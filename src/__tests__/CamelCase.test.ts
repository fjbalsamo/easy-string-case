import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "space separated to camelCase", input: "hello world", expected: "helloWorld" },
  { testIt: "dash separated to camelCase", input: "foo-bar-baz", expected: "fooBarBaz" },
  { testIt: "snake_case to camelCase", input: "foo_bar_baz", expected: "fooBarBaz" },
  { testIt: "PascalCase to camelCase", input: "HelloWorld", expected: "helloWorld" },
  { testIt: "dot.case to camelCase", input: "hello.world", expected: "helloWorld" },
  { testIt: "mixedCASE to camelCase", input: "mixedCASE input", expected: "mixedCASEInput" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "multiple separators to camelCase", input: "foo-bar.baz_qux", expected: "fooBarBazQux" },
  { testIt: "leading and trailing separators to camelCase", input: "  hello  world  ", expected: "helloWorld" },
  { testIt: "spêcial#char to camelCase", input: "some Text@ with spêcial#char", expected: "someTextWithSpecialChar" },
];

describe("CamelCase unit tests", () => {
  describe("toCamelCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toCamelCase(input)).toBe(expected);
      });
    });
  });
});
