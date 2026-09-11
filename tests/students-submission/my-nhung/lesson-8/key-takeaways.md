## Test Suite

- **Definition:** used to organize and group multiple related test cases together

```csharp
test.describe('<suite name>', async () => {
    test('test1', async ({ page }) => { ... });
    test('test2', async ({ page }) => { ... });
});
```

## Test hook

- **Definition:** Run specific code at different stages of the test lifecycle.

| Hook | Scope | When it runs | Common use |
| --- | --- | --- | --- |
| `beforeAll` | Suite | Once before all tests | Test data setup, login session, environment config |
| `afterAll` | Suite | Once after all tests | Cleanup, closing connections |
| `beforeEach` | Test | Before every test | Navigate to page, reset state |
| `afterEach` | Test | After every test | Screenshot on failure, logout, cleanup |
- **Execution flow**

```csharp
beforeAll
   beforeEach → Test 1 → afterEach
   beforeEach → Test 2 → afterEach
afterAll
```

## Assertion

- **Definition**: Verify **expected vs actual** results
- **Web-First Assertion:** Playwright automatically **waits** for conditions before failing.

| Assertion | Meaning |
| --- | --- |
| `await expect(elem).toBeAttached();` | Verifies the element is attached to the DOM |
| `await expect(elem).toBeChecked();` | Verifies the element is checked (checkbox, radio) |
| `await expect(elem).toBeEditable();` | Verifies the element is editable (input field) |
| `await expect(elem).toBeEmpty();` | Verifies the element is empty (often for warnings/errors) |
| `await expect(elem).toBeEnabled();` | Verifies the element is enabled (button/input) |
| `await expect(elem).toBeFocused();` | Verifies the element is focused |
| `await expect(elem).toBeHidden();` | Verifies the element is hidden from the page |
| `await expect(elem).toBeInViewport();` | Verifies the element is inside the viewport |
| `await expect(elem).toBeVisible();` | Verifies the element is visible |
| `await expect(elem).toContainText("abc");` | Verifies the element contains text |
| `await expect(elem).toHaveAttribute("href");` | Verifies the element has a specific attribute |
| `await expect(elem).toHaveClass("class-name");` | Verifies the element has a class |
| `await expect(elem).toHaveId("id");` | Verifies the element has an ID |
| `await expect(elem).toHaveText("");` | Verifies the element has exact text |
| `await expect(elem).toHaveValue("");` | Verifies an input has a value |
| `await expect(elem).toHaveValues([]);` | Verifies a select element has selected options |

| Assertion | Meaning |
| --- | --- |
| `expect().toBe();` | Checks strict equality (primitive values) |
| `expect().toEqual();` | Deep equality check (objects/arrays) |
| `expect().toContain();` | Checks an item exists in array or substring in string |
| `expect().toBeTruthy();` | Value is truthy (not null, false, undefined, 0, "") |
| `expect().toBeFalsy();` | Value is falsy |
| `expect().toBeGreaterThan();` | Greater than comparison |
| `expect().toBeLessThan();` | Less than comparison |