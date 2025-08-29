import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "camelCase to snake_case", input: "helloWorld", expected: "hello_world" },
  { testIt: "kebab-case to snake_case", input: "foo-barBaz", expected: "foo_bar_baz" },
  { testIt: "space separated to snake_case", input: "hello world", expected: "hello_world" },
  { testIt: "mixedCASE to snake_case", input: "mixedCASE input", expected: "mixed_case_input" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "PascalCase to snake_case", input: "HelloWorld", expected: "hello_world" },
  { testIt: "dot.case to snake_case", input: "hello.world", expected: "hello_world" },
  { testIt: "multiple separators to snake_case", input: "foo-bar.baz_qux", expected: "foo_bar_baz_qux" },
  { testIt: "leading and trailing separators to snake_case", input: "  hello  world  ", expected: "hello_world" },
  { testIt: "spêcial#char to snake_case", input: "some Text@ with spêcial#char", expected: "some_text_with_special_char" },
];

describe("SnakeCase unit tests", () => {
  describe("toSnakeCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toSnakeCase(input)).toBe(expected);
      });
    });
  });
});
