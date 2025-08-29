import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "camelCase to COBOL-CASE", input: "helloWorld", expected: "HELLO-WORLD" },
  { testIt: "snake_case to COBOL-CASE", input: "foo_bar_baz", expected: "FOO-BAR-BAZ" },
  { testIt: "kebab-case to COBOL-CASE", input: "foo-bar-baz", expected: "FOO-BAR-BAZ" },
  { testIt: "PascalCase to COBOL-CASE", input: "HelloWorld", expected: "HELLO-WORLD" },
  { testIt: "dot.case to COBOL-CASE", input: "hello.world", expected: "HELLO-WORLD" },
  { testIt: "space separated to COBOL-CASE", input: "hello world", expected: "HELLO-WORLD" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "multiple separators to COBOL-CASE", input: "foo-bar.baz_qux", expected: "FOO-BAR-BAZ-QUX" },
  { testIt: "leading and trailing separators to COBOL-CASE", input: "  hello  world  ", expected: "HELLO-WORLD" },
  { testIt: "spêcial#char to COBOL-CASE", input: "some Text@ with spêcial#char", expected: "SOME-TEXT-WITH-SPECIAL-CHAR" },
];

describe("CobolCase unit tests", () => {
  describe("toCobolCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toCobolCase(input)).toBe(expected);
      });
    });
  });
});
