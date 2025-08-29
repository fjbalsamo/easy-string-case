import { CommonCase } from "./CommonCase.class";

export class StringCase {
  /**
   * Convert a string to kebab-case (lowercase words separated by hyphens).
   *
   * The input is first normalized into an array of words via CommonCase.normalize(),
   * then the words are joined with '-' and the result is lowercased.
   *
   * Examples:
   * - "HelloWorld" -> "hello-world"
   * - "some_valueExample" -> "some-value-example"
   *
   * @param str - The input string to convert.
   * @returns The kebab-cased string: lowercase, hyphen-separated words.
   */
  static toKebabCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words.join("-").toLowerCase();
  }

  /**
   * Convert a string to snake_case.
   *
   * This method normalizes the input into discrete words using CommonCase.normalize,
   * then joins those words with underscores and converts the result to lower case.
   *
   * @param str - The input string to convert (may contain spaces, dashes, camelCase, etc.).
   * @returns The snake_cased representation of the input string. Returns an empty string when given an empty input.
   *
   * @remarks
   * - Relies on CommonCase.normalize to split the input into words.
   * - The output contains only lower-case letters separated by underscores.
   *
   * @example
   * toSnakeCase("HelloWorld"); // "hello_world"
   * @example
   * toSnakeCase("foo-bar baz"); // "foo_bar_baz"
   */
  static toSnakeCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words.join("_").toLowerCase();
  }

  /**
   * Convert a string into camelCase.
   *
   * The input is first normalized into an array of words using CommonCase.normalize.
   * The first word is converted to all lowercase; each subsequent word has its first
   * character uppercased and the remainder left as-is, then all words are concatenated.
   *
   * @param str - The string to convert to camelCase.
   * @returns The camelCased representation of the input string.
   *
   * @example
   * ```ts
   * StringCase.toCamelCase('hello world') // 'helloWorld'
   * StringCase.toCamelCase('XML_http-request') // 'xmlHttpRequest'
   * ```
   */
  static toCamelCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words
      .map((word, index) =>
        index === 0
          ? word.toLowerCase()
          : word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join("");
  }

  /**
   * Convert a string to PascalCase (UpperCamelCase).
   *
   * The input is first normalized via CommonCase.normalize(...) into an array of
   * words. Each word's first character is upper-cased and the remainder of the
   * word is left as-is, then all words are joined together without separators.
   *
   * Examples:
   * - "hello world" -> "HelloWorld"
   * - "foo_bar-baz" -> "FooBarBaz"
   * - "" -> ""
   *
   * @param str - The input string to convert.
   * @returns The PascalCase version of the input string.
   */
  static toPascalCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
  }

  /**
   * Convert a string to title case.
   *
   * The input is first normalized into words using CommonCase.normalize(str). Each resulting word
   * has its first character converted to upper case while the remainder of the word is left as-is.
   * The words are then joined together with a single space.
   *
   * Notes:
   * - Behavior depends on CommonCase.normalize: how the input is split into words affects the result.
   * - The function does not force the rest of each word to lower case; only the first character is uppercased.
   * - Non-letter leading characters are preserved and will be uppercased if applicable by String.prototype.toUpperCase.
   * - For empty input (or when normalization yields no words), an empty string is returned.
   *
   * Examples:
   * - "hello world" -> "Hello World"
   * - "mixedCASE input" -> "MixedCASE Input"
   *
   * @param str - The string to convert to title case.
   * @returns The title-cased string where each normalized word's first character is uppercased and words are joined by spaces.
   */
  static toTitleCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  /**
   * Convert a string to "dot case" (lowercase words separated by dots).
   *
   * This method uses CommonCase.normalize to split and normalize the input into
   * an array of words, then joins those words with '.' and lowercases the result.
   *
   * Example:
   * ```ts
   * // "HelloWorld" -> "hello.world"
   * StringCase.toDotCase("HelloWorld");
   *
   * // "snake_case-example" -> "snake.case.example"
   * StringCase.toDotCase("snake_case-example");
   * ```
   *
   * @param str - The input string to convert.
   * @returns The dot-cased string: a lowercase sequence of words separated by dots.
   *          If CommonCase.normalize returns an empty array, an empty string is returned.
   *
   * @remarks
   * - Delegates word extraction and normalization to CommonCase.normalize; the exact
   *   handling of punctuation, acronyms, and numbers depends on that implementation.
   * - This function always returns a lowercase result.
   *
   * @see CommonCase.normalize
   */
  static toDotCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words.join(".").toLowerCase();
  }

  /**
   * Convert a string to "path case": lowercase words separated by forward slashes.
   *
   * The input is first normalized into constituent words via CommonCase.normalize(),
   * then the words are joined with '/' and the result is lowercased.
   *
   * @param str - The input string to convert. Supports various input formats
   *              (e.g., camelCase, PascalCase, snake_case, kebab-case, space-separated).
   * @returns The path-cased string (words separated by '/' and all in lowercase).
   *          If normalization yields no words (e.g., empty input), an empty string is returned.
   *
   * @example
   * // returns "foo/bar/baz"
   * StringCase.toPathCase("FooBarBaz");
   *
   * @example
   * // returns "foo/bar"
   * StringCase.toPathCase("foo bar");
   */
  static toPathCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words.join("/").toLowerCase();
  }

  /**
   * Convert a string to sentence case.
   *
   * This method first normalizes the input using CommonCase.normalize (to obtain an
   * ordered array of "words" from the input). It then transforms the first word so
   * that its first character is uppercased and the remainder of that first word is
   * left as-is, while every subsequent word is lowercased. The transformed words
   * are joined with a single space and returned as the resulting sentence-cased string.
   *
   * Notes:
   * - If CommonCase.normalize returns an empty array, an empty string is returned.
   * - Only the first character of the first word is uppercased; the rest of the
   *   first word is not forcefully lowercased.
   * - Subsequent words are fully lowercased.
   *
   * @param str - The input string to convert to sentence case.
   * @returns The sentence-cased string.
   *
   * @example
   * // returns "Hello world"
   * toSentenceCase("hello WORLD");
   *
   * @example
   * // returns "This is a test"
   * toSentenceCase("THIS_IS_A_TEST");
   */
  static toSentenceCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words
      .map((word, index) =>
        index === 0
          ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
          : word.toLowerCase()
      )
      .join(" ");
  }

  /**
   * Convert a string to SCREAMING_SNAKE_CASE.
   *
   * The input is first normalized into discrete words via CommonCase.normalize,
   * then the words are joined with underscores and the resulting string is
   * converted to uppercase.
   *
   * @param str - The input string to convert.
   * @returns The input converted to SCREAMING_SNAKE_CASE (words separated by underscores and all letters uppercased).
   *
   * @example
   * // "helloWorld" -> "HELLO_WORLD"
   * toScreamingSnakeCase("helloWorld");
   *
   * @example
   * // "foo-bar baz" -> "FOO_BAR_BAZ"
   * toScreamingSnakeCase("foo-bar baz");
   */
  static toScreamingSnakeCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words.join("_").toUpperCase();
  }

  /**
   * Convert a string to COBOL case (uppercased words separated by hyphens).
   *
   * This method normalizes the input into discrete words (via CommonCase.normalize),
   * joins them with hyphens ("-"), and returns the result in upper case.
   *
   * @param str - The input string to convert. Can be in any common case (camelCase, snake_case, PascalCase, space separated, etc.).
   * @returns The COBOL-case representation of the input (e.g. "HELLO-WORLD").
   *
   * @example
   * // "helloWorld" -> "HELLO-WORLD"
   * toCobolCase("helloWorld");
   *
   * @example
   * // "snake_case" -> "SNAKE-CASE"
   * toCobolCase("snake_case");
   *
   * @remarks
   * Behavior depends on CommonCase.normalize for splitting into words; characters considered part of words
   * and handling of punctuation/empty input are delegated to that utility.
   */
  static toCobolCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words.join("-").toUpperCase();
  }

  /**
   * Converts the given string to UpperCamelCase (also known as PascalCase).
   *
   * The input is first normalized into constituent words via CommonCase.normalize,
   * then each word's first character is converted to uppercase and the words are
   * concatenated without separators.
   *
   * Examples:
   * - "hello world" -> "HelloWorld"
   * - "snake_case"  -> "SnakeCase"
   * - "foo-bar"     -> "FooBar"
   * - ""            -> ""
   *
   * @param str - The string to convert.
   * @returns The converted string in UpperCamelCase (PascalCase).
   */
  static toUpperCamelCase(str: string): string {
    const words = CommonCase.normalize(str);
    return words
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
  }
}
