export default class ErrorRepository {
    constructor(){
        this.errorMap = new Map([
            [400, 'Bad Request'],
            [401, 'Unauthorized'],
            [402, 'Payment Required '],
            [403, 'Forbidden'],
            [404, 'Not Found'],
            [405, 'Method Not Allowed'],
        ]);
    }
    translate(code) {
        let text = this.errorMap.get(code);
        if (text === undefined) {
            text = 'Unknown Error';
        }
        return text;
    }
}