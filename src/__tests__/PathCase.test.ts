import { StringCase } from "../classes/StringCase.class";

const test = [
  { testIt: "camelCase to path case", input: "helloWorld", expected: "hello/world" },
  { testIt: "snake_case to path case", input: "foo_barBaz", expected: "foo/bar/baz" },
  { testIt: "space separated to path case", input: "hello world", expected: "hello/world" },
  { testIt: "mixedCASE to path case", input: "mixedCASE input", expected: "mixed/case/input" },
  { testIt: "empty string", input: "", expected: "" },
  { testIt: "PascalCase to path case", input: "HelloWorld", expected: "hello/world" },
  { testIt: "dot.case to path case", input: "hello.world", expected: "hello/world" },
  { testIt: "multiple separators to path case", input: "foo_bar.baz-qux", expected: "foo/bar/baz/qux" },
  { testIt: "leading and trailing separators to path case", input: "  hello  world  ", expected: "hello/world" },
  { testIt: "spêcial#char to path case", input: "some Text@ with spêcial#char", expected: "some/text/with/special/char" },
];

describe("PathCase unit tests", () => {
  describe("toPathCase", () => {
    test.forEach(({ expected, input, testIt }) => {
      it(`should convert \"${input}\" to \"${expected}\" (${testIt})`, () => {
        expect(StringCase.toPathCase(input)).toBe(expected);
      });
    });
  });
});
