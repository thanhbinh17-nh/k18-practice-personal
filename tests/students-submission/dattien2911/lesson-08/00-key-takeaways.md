test suite: test.describe : tập hợp các test case
-> test suite group các tcs lại để dễ quản lý

test hook:
- các thời điểm chạy test
- các thời điểm chạy suite
playwright có các hook:
- beforeAll: run trước tất cả các tcs
- beforeEach: run trước mỗi tcs
- afterAll: run sau tất cả các tcs
- afterEachL run sau mỗi tcs

assertion: verify result sau mỗi action của automation

expect(value) = (value )

web-first assertion
ex expect(abc).toBeEnabled({timout: 7000})
