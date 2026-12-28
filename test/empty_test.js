"use strict";

module("empty");
test("allow empty inputs", function() {
    var input = $("#input1").maskMoney({ precision: 2, allowEmpty: true });
    input.val("");
    input.trigger("focus");
    equal(input.val(), "", "allow empty inputs");
});

test("don't allow empty inputs", function() {
    var input = $("#input1").maskMoney({ precision: 2, allowEmpty: false });
    input.val("");
    input.trigger("focus");
    equal(input.val(), "0.00", "don't allow empty inputs");
});

test("clear negative zero on blur when zero is not allowed", function() {
    var input = $("#input1").maskMoney({ precision: 0, allowNegative: true, allowZero: false });
    input.val("-0").trigger("focus");
    equal(input.val(), "-0", "the sign is available while editing");
    input.trigger("blur");
    equal(input.val(), "", "negative zero is cleared on blur");
});

test("distinguish negative zero from negative amounts with affixes", function() {
    var input = $("#input1").maskMoney({ allowNegative: true, prefix: "$", suffix: " USD" });
    input.val("-0.00").trigger("focus").trigger("blur");
    equal(input.val(), "", "formatted negative zero is cleared");
    input.val("-0.01").trigger("focus").trigger("blur");
    equal(input.val(), "-$0.01 USD", "a negative nonzero amount is preserved");
});

test("normalize negative zero when zero is allowed", function() {
    var input = $("#input1").maskMoney({ allowNegative: true, allowZero: true, decimal: "," });
    input.val("-0,00").trigger("focus").trigger("blur");
    equal(input.val(), "0,00", "the field keeps its formatted zero without the sign");
});
