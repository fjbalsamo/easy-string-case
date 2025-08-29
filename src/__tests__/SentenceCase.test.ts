import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "all lower to sentence case", input: "hello world", expected: "Hello world" },
  { testIt: "all upper to sentence case", input: "HELLO WORLD", expected: "Hello world" },
  { testIt: "snake_case to sentence case", input: "foo_bar_baz", expected: "Foo bar baz" },
  { testIt: "kebab-case to sentence case", input: "foo-bar-baz", expected: "Foo bar baz" },
  { testIt: "PascalCase to sentence case", input: "HelloWorld", expected: "Hello world" },
  { testIt: "dot.case to sentence case", input: "hello.world", expected: "Hello world" },
  { testIt: "camelCase to sentence case", input: "helloWorld", expected: "Hello world" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "multiple separators to sentence case", input: "foo-bar.baz_qux", expected: "Foo bar baz qux" },
  { testIt: "leading and trailing separators to sentence case", input: "  hello  world  ", expected: "Hello world" },
  { testIt: "spêcial#char to sentence case", input: "some Text@ with spêcial#char", expected: "Some text with special char" },
];

describe("SentenceCase unit tests", () => {
  describe("toSentenceCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toSentenceCase(input)).toBe(expected);
      });
    });
  });
});
