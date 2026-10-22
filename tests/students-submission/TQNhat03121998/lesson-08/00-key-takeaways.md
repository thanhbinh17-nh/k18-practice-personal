## Playwright

### describe

- **Test suite**: Tập hợp test case giúp quản lý được dễ dàng hơn 
```
test.describe('<Tên suite>', async() => {
    
    test('test 1', async({ page }) => {
        //Code1
    });

    test('test 2', async({ page }) => {
        //Code2
    });

});
```
### Hooks

- Các thời điểm khi chạy test và suite: Trước, trong, sau khi chạy còn được gọi là các Hooks, bao gồm:
    
    - beforeAll 
    - beforeEach
    - afterEach
    - afterAll

### Assertion

- **Assertion** trong lập trình có nghĩa là khẳng định hoặc xác nhận, để kiểm tra xem một điều có diễn ra đúng như mong đợi không.

- Các loại assertion: 

    - Generic assertion (từ thư viện expect): expect(giá trị) = giá trị
    ```
        expect(value).toBe(expected);
        expect(array).toHaveLength(3);
        expect(string).toContain('text');
    ```
    - Web-first assertions: expect (phần tử) có giá trị
    ```
        await expect(page.locator('button')).toBeVisible();
        await expect(page.locator('button')).toHaveTitle(/Homepage/);
    ```
