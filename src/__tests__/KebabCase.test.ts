import { StringCase } from "../classes/StringCase.class";

const test = [
  {
    testIt: "camelCase to kebab-case",
    input: "helloWorld",
    expected: "hello-world",
  },
  {
    testIt: "snake_case to kebab-case",
    input: "foo_barBaz",
    expected: "foo-bar-baz",
  },
  {
    testIt: "space separated to kebab-case",
    input: "hello world",
    expected: "hello-world",
  },
  {
    testIt: "mixedCASE to kebab-case",
    input: "mixedCASE input",
    expected: "mixed-case-input",
  },
  {
    testIt: "empty string",
    input: "",
    expected: "",
  },
  {
    testIt: "PascalCase to kebab-case",
    input: "HelloWorld",
    expected: "hello-world",
  },
  {
    testIt: "dot.case to kebab-case",
    input: "hello.world",
    expected: "hello-world",
  },
  {
    testIt: "multiple separators to kebab-case",
    input: "foo_bar.baz-qux",
    expected: "foo-bar-baz-qux",
  },
  {
    testIt: "leading and trailing separators to kebab-case",
    input: "  hello  world  ",
    expected: "hello-world",
  },
  {
    testIt: "spêcial#char to kebab-case",
    input: "some Text@ with spêcial#char",
    expected: "some-text-with-special-char",
  },
];

describe("KebabCase unit tests", () => {
  describe("toKebabCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert "${input}" to "${expected}" (${testIt})`, () => {
        expect(StringCase.toKebabCase(input)).toBe(expected);
      });
    });
  });
});
