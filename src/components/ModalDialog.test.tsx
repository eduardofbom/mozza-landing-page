import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ModalDialog } from './ModalDialog';

function mockScrollMetrics(
  el: HTMLElement,
  metrics: { scrollTop: number; clientHeight: number; scrollHeight: number },
) {
  Object.defineProperty(el, 'scrollTop', {
    value: metrics.scrollTop,
    writable: true,
    configurable: true,
  });
  Object.defineProperty(el, 'clientHeight', {
    value: metrics.clientHeight,
    configurable: true,
  });
  Object.defineProperty(el, 'scrollHeight', {
    value: metrics.scrollHeight,
    configurable: true,
  });
}

describe('ModalDialog scroll indicator', () => {
  it('shows the bottom gradient and clickable arrow when content overflows, scrolls on click, and hides at bottom', async () => {
    render(
      <ModalDialog
        isOpen
        onClose={vi.fn()}
        labelledBy="test-modal-title"
        closeLabel="Fechar"
        scrollMoreLabel="Rolar para ver mais conteúdo"
      >
        <h2 id="test-modal-title">Teste Modal</h2>
        <div style={{ height: '1200px' }}>Conteúdo extenso</div>
      </ModalDialog>,
    );

    const scroller = screen.getByTestId('modal-scroll-container');
    const indicator = screen.getByTestId('modal-scroll-indicator');
    const scrollButton = screen.getByRole('button', {
      name: 'Rolar para ver mais conteúdo',
      hidden: true,
    });

    const scrollToMock = vi.fn();
    scroller.scrollTo = scrollToMock;

    mockScrollMetrics(scroller, {
      scrollTop: 0,
      clientHeight: 500,
      scrollHeight: 1100,
    });
    fireEvent.scroll(scroller);

    await waitFor(() => {
      expect(indicator).toHaveAttribute('aria-hidden', 'false');
      expect(indicator.className).toContain('opacity-100');
    });

    fireEvent.click(scrollButton);
    expect(scrollToMock).toHaveBeenCalledWith({
      top: 325,
      behavior: 'smooth',
    });

    mockScrollMetrics(scroller, {
      scrollTop: 596,
      clientHeight: 500,
      scrollHeight: 1100,
    });
    fireEvent.scroll(scroller);

    await waitFor(() => {
      expect(indicator).toHaveAttribute('aria-hidden', 'true');
      expect(indicator.className).toContain('opacity-0');
    });
  });

  it('keeps the indicator hidden when content fits without overflow', async () => {
    render(
      <ModalDialog
        isOpen
        onClose={vi.fn()}
        labelledBy="short-modal-title"
        closeLabel="Fechar"
      >
        <h2 id="short-modal-title">Modal Curto</h2>
        <p>Sem overflow</p>
      </ModalDialog>,
    );

    const scroller = screen.getByTestId('modal-scroll-container');
    const indicator = screen.getByTestId('modal-scroll-indicator');

    mockScrollMetrics(scroller, {
      scrollTop: 0,
      clientHeight: 500,
      scrollHeight: 420,
    });
    fireEvent.scroll(scroller);

    await waitFor(() => {
      expect(indicator).toHaveAttribute('aria-hidden', 'true');
      expect(indicator.className).toContain('opacity-0');
    });
  });
});
