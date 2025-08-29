import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "camelCase to SCREAMING_SNAKE_CASE", input: "helloWorld", expected: "HELLO_WORLD" },
  { testIt: "snake_case to SCREAMING_SNAKE_CASE", input: "foo_bar_baz", expected: "FOO_BAR_BAZ" },
  { testIt: "kebab-case to SCREAMING_SNAKE_CASE", input: "foo-bar-baz", expected: "FOO_BAR_BAZ" },
  { testIt: "PascalCase to SCREAMING_SNAKE_CASE", input: "HelloWorld", expected: "HELLO_WORLD" },
  { testIt: "dot.case to SCREAMING_SNAKE_CASE", input: "hello.world", expected: "HELLO_WORLD" },
  { testIt: "space separated to SCREAMING_SNAKE_CASE", input: "hello world", expected: "HELLO_WORLD" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "multiple separators to SCREAMING_SNAKE_CASE", input: "foo-bar.baz_qux", expected: "FOO_BAR_BAZ_QUX" },
  { testIt: "leading and trailing separators to SCREAMING_SNAKE_CASE", input: "  hello  world  ", expected: "HELLO_WORLD" },
  { testIt: "spêcial#char to SCREAMING_SNAKE_CASE", input: "some Text@ with spêcial#char", expected: "SOME_TEXT_WITH_SPECIAL_CHAR" },
];

describe("ScreamingSnakeCase unit tests", () => {
  describe("toScreamingSnakeCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toScreamingSnakeCase(input)).toBe(expected);
      });
    });
  });
});
