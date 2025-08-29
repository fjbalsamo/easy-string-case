import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "camelCase to dot.case", input: "helloWorld", expected: "hello.world" },
  { testIt: "snake_case to dot.case", input: "snake_case-example", expected: "snake.case.example" },
  { testIt: "space separated to dot.case", input: "hello world", expected: "hello.world" },
  { testIt: "mixedCASE to dot.case", input: "mixedCASE input", expected: "mixed.case.input" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "PascalCase to dot.case", input: "HelloWorld", expected: "hello.world" },
  { testIt: "kebab-case to dot.case", input: "foo-bar-baz", expected: "foo.bar.baz" },
  { testIt: "multiple separators to dot.case", input: "foo_bar.baz-qux", expected: "foo.bar.baz.qux" },
  { testIt: "leading and trailing separators to dot.case", input: "  hello  world  ", expected: "hello.world" },
  { testIt: "spêcial#char to dot.case", input: "some Text@ with spêcial#char", expected: "some.text.with.special.char" },
];

describe("DotCase unit tests", () => {
  describe("toDotCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toDotCase(input)).toBe(expected);
      });
    });
  });
});
