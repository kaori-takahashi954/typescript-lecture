const displayHistory = document.getElementById("display-history");

export class DisplayHistory {
  private readonly element: HTMLElement | null;

  constructor(
    element: HTMLElement | null = document.getElementById("display-history"),
  ) {
    this.element = element;
  }
  public render(text: string): void {
    if (!this.element) {
      return;
    }
    this.element.textContent = text;
  }

  public clear(): void {
    this.render("");
  }
}
