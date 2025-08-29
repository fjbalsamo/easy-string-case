import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "mixedCASE to title case", input: "mixedCASE input", expected: "Mixed CASE Input" },
  { testIt: "dash separated to title case", input: "foo-bar-baz", expected: "Foo Bar Baz" },
  { testIt: "snake_case to title case", input: "foo_bar_baz", expected: "Foo Bar Baz" },
  { testIt: "PascalCase to title case", input: "HelloWorld", expected: "Hello World" },
  { testIt: "dot.case to title case", input: "hello.world", expected: "Hello World" },
  { testIt: "camelCase to title case", input: "helloWorld", expected: "Hello World" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "multiple separators to title case", input: "foo-bar.baz_qux", expected: "Foo Bar Baz Qux" },
  { testIt: "leading and trailing separators to title case", input: "  hello  world  ", expected: "Hello World" },
  { testIt: "spêcial#char to title case", input: "some Text@ with spêcial#char", expected: "Some Text With Special Char" },
];

describe("TitleCase unit tests", () => {
  describe("toTitleCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toTitleCase(input)).toBe(expected);
      });
    });
  });
});
