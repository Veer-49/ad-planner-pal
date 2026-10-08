/** Paginate measured DOM blocks before rasterising; canvas slicing ignores CSS breaks. */
export function paginatePdfContent(content: HTMLElement, pageHeight: number): HTMLElement[] {
  const page = content.cloneNode(false) as HTMLElement;
  page.style.minHeight = '0';
  page.style.height = 'auto';
  const probe = page.cloneNode(false) as HTMLElement;
  content.parentElement?.appendChild(probe);
  const styles = getComputedStyle(content);
  const capacity = pageHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom);
  const measure = (node: HTMLElement) => {
    probe.replaceChildren(node);
    const bounds = node.getBoundingClientRect();
    const css = getComputedStyle(node);
    return bounds.height + parseFloat(css.marginTop || '0') + parseFloat(css.marginBottom || '0');
  };
  const copy = (node: HTMLElement) => node.cloneNode(true) as HTMLElement;

  const isAvoidBreak = (el: HTMLElement) => {
    if (el.matches('.card, .hero-card, .hero-row, .sec-wrapper, .breakdown-wrap, .note, .note-yellow')) {
      return true;
    }
    const css = getComputedStyle(el);
    return css.breakInside === 'avoid' || css.pageBreakInside === 'avoid' || el.style.breakInside === 'avoid' || el.style.pageBreakInside === 'avoid';
  };

  function split(node: HTMLElement, limit: number): HTMLElement[] {
    const whole = copy(node);
    const height = measure(whole);

    if (height <= limit) return [whole];

    // Keep cards and break-avoiding elements intact if they fit within a single page capacity
    if (height <= capacity && isAvoidBreak(node)) return [whole];

    if (node.tagName === 'TABLE') {
      const table = node as HTMLTableElement;
      const rows = Array.from(table.tBodies).flatMap(body => Array.from(body.rows));
      const chunks: HTMLElement[] = [];
      const makeTable = () => {
        const result = table.cloneNode(false) as HTMLTableElement;
        for (const child of Array.from(table.children)) {
          if (['COLGROUP', 'THEAD'].includes(child.tagName)) result.appendChild(copy(child as HTMLElement));
        }
        result.appendChild(document.createElement('tbody'));
        return result;
      };
      let current = makeTable();
      for (const row of rows) {
        const rowCopy = copy(row);
        current.tBodies[0]?.appendChild(rowCopy);
        if (measure(current) > limit && (current.tBodies[0]?.rows.length ?? 0) > 1) {
          rowCopy.remove();
          chunks.push(current);
          current = makeTable();
          current.tBodies[0]?.appendChild(rowCopy);
        }
      }
      if (table.tFoot) {
        const footer = copy(table.tFoot);
        current.appendChild(footer);
        if (measure(current) > limit && (current.tBodies[0]?.rows.length ?? 0) > 0) {
          footer.remove();
          chunks.push(current);
          current = makeTable();
          current.appendChild(footer);
        }
      }
      chunks.push(current);
      return chunks.map(chunk => fitLeaf(chunk, limit));
    }

    const children = Array.from(node.children) as HTMLElement[];
    if (!children.length) return [fitLeaf(whole, limit)];
    const first = children[0];
    const heading = first && (first.matches('.sec-label, label') ||
      (node.matches('.card') && first.tagName === 'DIV' && !first.children.length)) ? first : undefined;
    const shell = () => {
      const result = node.cloneNode(false) as HTMLElement;
      if (heading) result.appendChild(copy(heading));
      return result;
    };
    // Reserve wrapper padding, border, margins and any repeated heading on each fragment.
    const headingCss = heading ? getComputedStyle(heading) : undefined;
    const headingMargins = headingCss
      ? parseFloat(headingCss.marginTop || '0') + parseFloat(headingCss.marginBottom || '0')
      : 0;
    // An empty wrapper collapses heading margins; reserve them explicitly for populated fragments.
    const overhead = measure(shell()) + headingMargins;
    const childLimit = Math.max(40, limit - overhead - 2);
    const parts = children.filter(child => child !== heading).flatMap(child => split(child, childLimit));
    const chunks: HTMLElement[] = [];
    let current = shell();
    let count = 0;
    for (const part of parts) {
      current.appendChild(part);
      if (measure(current) > limit && count > 0) {
        part.remove();
        chunks.push(current);
        current = shell();
        current.appendChild(part);
        count = 0;
      }
      count++;
    }
    chunks.push(current);
    return chunks.map(chunk => fitLeaf(chunk, limit));
  }

  // Exceptional single rows/fields taller than an entire page are reduced intact, never clipped.
  function fitLeaf(node: HTMLElement, limit: number): HTMLElement {
    const height = measure(node);
    if (height <= limit) return node;
    const ratio = limit / height;
    const wrapper = document.createElement('div');
    wrapper.style.height = `${limit}px`;
    wrapper.style.position = 'relative';
    node.style.transformOrigin = 'top left';
    node.style.transform = `scale(${ratio})`;
    node.style.width = `${probe.clientWidth}px`;
    wrapper.appendChild(node);
    return wrapper;
  }

  try {
    const blocks = (Array.from(content.children) as HTMLElement[]).flatMap(node => split(node, capacity));
    const pages: HTMLElement[] = [];
    let current = page.cloneNode(false) as HTMLElement;
    probe.replaceChildren(current);
    for (const block of blocks) {
      current.appendChild(block);
      if (current.getBoundingClientRect().height > pageHeight && current.children.length > 1) {
        block.remove();
        pages.push(current);
        current = page.cloneNode(false) as HTMLElement;
        probe.replaceChildren(current);
        current.appendChild(block);
      }
    }
    if (current.children.length) pages.push(current);
    // Validate in the final parent context too: nested measurement can differ when margins collapse.
    return pages.map(result => {
      content.parentElement?.appendChild(result);
      const height = result.getBoundingClientRect().height;
      if (height <= pageHeight) {
        result.remove();
        return result;
      }
      const ratio = pageHeight / height;
      const frame = document.createElement('div');
      frame.style.width = `${content.getBoundingClientRect().width}px`;
      frame.style.height = `${pageHeight}px`;
      frame.style.position = 'relative';
      result.style.transformOrigin = 'top left';
      result.style.transform = `scale(${ratio})`;
      frame.appendChild(result);
      return frame;
    });
  } finally {
    probe.remove();
  }
}