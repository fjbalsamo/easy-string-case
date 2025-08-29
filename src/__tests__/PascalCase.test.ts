import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "snake_case to PascalCase", input: "foo_bar_baz", expected: "FooBarBaz" },
  { testIt: "space separated to PascalCase", input: "hello world", expected: "HelloWorld" },
  { testIt: "kebab-case to PascalCase", input: "foo-bar-baz", expected: "FooBarBaz" },
  { testIt: "camelCase to PascalCase", input: "helloWorld", expected: "HelloWorld" },
  { testIt: "dot.case to PascalCase", input: "hello.world", expected: "HelloWorld" },
  { testIt: "mixedCASE to PascalCase", input: "mixedCASE input", expected: "MixedCASEInput" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "multiple separators to PascalCase", input: "foo-bar.baz_qux", expected: "FooBarBazQux" },
  { testIt: "leading and trailing separators to PascalCase", input: "  hello  world  ", expected: "HelloWorld" },
  { testIt: "spêcial#char to PascalCase", input: "some Text@ with spêcial#char", expected: "SomeTextWithSpecialChar" },
];

describe("PascalCase unit tests", () => {
  describe("toPascalCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toPascalCase(input)).toBe(expected);
      });
    });
  });
});
