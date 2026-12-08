try {
    let marks = -10;
    if (marks < 0) {
        throw new Error("Marks cannot be negative.");
    }
}
catch (e) {
    console.log(e.message);
}
finally {
    console.log("Validation completed.");
}
