import ErrorRepository from '../ErrorRepository';

test('ErrorRepository 1', () => {
    const errRepo = new ErrorRepository();
    expect(errRepo.translate(404)).toBe('Not Found');
});
test('ErrorRepository no such code', () => {
    const errRepo = new ErrorRepository();
    expect(errRepo.translate(411)).toBe('Unknown Error');
});
