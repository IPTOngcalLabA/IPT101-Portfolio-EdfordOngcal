export const book = {
    title: "Love Without Limits",
    author: "Maxinejiji",
    year: "2014",
    Bookprocess() {
        return `Year published: ${this.year} | "${this.title}" by ${this.author}`;
    }
};

export const student = {
    name: "Edford U. Ongcal",
    id: 6857,
    program: "Bachelor of Science in Information Technology",
    getStudentLabel() {
        return `Student: ${this.name} | ID: ${this.id} | Program: ${this.program}`;
    }
};
