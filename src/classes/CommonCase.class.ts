export class CommonCase {
  static normalize(input: string) {
    const cleaned = input
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      // unify common separators to spaces
      .replace(/[_\.\-]+/g, " ")
      // separate camelCase / PascalCase boundaries
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      // handle sequences like "XMLHttpRequest" -> "XML Http Request"
      .replace(/([A-Z]+)([A-Z][a-z0-9])/g, "$1 $2")
      .trim();

    // Extract words (Unicode aware when available)
    const words =
      cleaned.match(/\p{L}[\p{L}\p{N}]*/gu) ??
      cleaned.match(/[A-Za-z0-9]+/g) ??
      [];

    return words;
  }
}
