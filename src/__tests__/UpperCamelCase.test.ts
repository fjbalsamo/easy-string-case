import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "snake_case to UpperCamelCase", input: "foo_bar_baz", expected: "FooBarBaz" },
  { testIt: "space separated to UpperCamelCase", input: "hello world", expected: "HelloWorld" },
  { testIt: "kebab-case to UpperCamelCase", input: "foo-bar-baz", expected: "FooBarBaz" },
  { testIt: "camelCase to UpperCamelCase", input: "helloWorld", expected: "HelloWorld" },
  { testIt: "dot.case to UpperCamelCase", input: "hello.world", expected: "HelloWorld" },
  { testIt: "mixedCASE to UpperCamelCase", input: "mixedCASE input", expected: "MixedCASEInput" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "multiple separators to UpperCamelCase", input: "foo-bar.baz_qux", expected: "FooBarBazQux" },
  { testIt: "leading and trailing separators to UpperCamelCase", input: "  hello  world  ", expected: "HelloWorld" },
  { testIt: "spêcial#char to UpperCamelCase", input: "some Text@ with spêcial#char", expected: "SomeTextWithSpecialChar" },
];

describe("UpperCamelCase unit tests", () => {
  describe("toUpperCamelCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toUpperCamelCase(input)).toBe(expected);
      });
    });
  });
});
