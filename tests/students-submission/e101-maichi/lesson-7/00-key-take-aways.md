# DOM: Mối quan hê
## DOM: visualize 
- Node gốc -> Node hiện tại -> Node cần chú ý
+ Self: Node hiện tại
+ Parent: cha là node phía trên trực tiếp của node hiện tại 
+ Ancestor: tổ tiên là các node: 
(1) cha 
(2) cha của (1)
(3) cha của (2) ...
+ Descendant: hậu duệ là các node con, cháu, chắt ...
+ Sibling: anh em là phần tử cùng cấp và cùng cha
+ Following: theo sao gồm các node ở phía bên tay phải của node hiện tại
+ Preceding: phía trước gồm các node ở phía bên trái của node hiện tại, trừ các node ancestor
+ Following - sibling: anh em phía sau = following + sibling
+ Preceding - sibling: anh em phía trước = preceding + sibling
# Xpath advance
- Xpath axes methods là các phương pháp để điều hướn và chọn các node trong cây DOM XML/HTML dựa trên mối quan hệ giữa các node với nhau 
**Công dụng:** 
- Tìm kiếm elements dựa trên vị trí tương đối 
- Linh hoạt hơn việc chỉ dùng đường dẫn tuyệt đối hoặc tương đối
**Wildcard** nghĩa là khớp tất cả
VD: //div -> khớp thẻ div 
//* -> khớp tất cẩ các loại thẻ
**child - con trực tiếp**
VD: Tìm tất các các button con trực tiếp của form
//form[@id= 'test-form']/child::button
**descendant - Tất cả con cháu**
VD: Tìm tất cả các input trong form (mọi cấp)
//form[@id='test-form']/descendant::input
**parent - Tìm cha**
VD: Tìm form cha của button "Create test case"
//button[test()='Create Test Case']/ parent::form
**ancestor - Tìm tổ tiên**
VD: Tìm button "Edit" trong table, tìm table tổ tiền
//button[@class='btn-edit']/ancestor::table
**following-sibling - Anh em phía sau**
VD: - Từ lable "Test Case Name", tìm input cùng cấp ngay sau nó
//lable[@for='testName']/following-sibling::input
- Từ cột "Test Name" có text "Login Validation", lấy các cột tiếp theo
//td[test()='Login Validation']/following-sibling::td
**preceding-sibling - Anh em đứng trước**
VD: Từ button "Reset Form", tìm button đứng trước nó
//button[@class= 'btn=reset']/preceding-sibling::button
**following - Tất cả các node sau trong document**
VD: Từ h2 "Test case list", tìm tất cả các button "Run test" phía sau: 
//h2[test()= 'Test Cases List']/following::button[@class='btn-run']
**ancestor-or-self - Tổ tiên hoặc chính nó**
VD: Tìm tất cả span status trong table (bao gồm cả chính nó nếu là span)
//table[@id='test-table']/ancestor-or-self::span[contains(@class, 'status')]
**preceding - Tất cả các node trước document**
VD: Từ h2 "Test Execution Results", tìm tất cả td có text "High" phía trước
//h2[text()='Test Execution Results']/preceding::td[@class='priority-high']
**descendant-or-self - Con cháu hoặc chính nó**
VD: Tìm tất cả các span status trong table (bao gồm cả chính nó nếu là span)
//table[@id='test-table']/descendant-or-self::span[contains(@class,'status')]
# Xpath: axes
//tag/relationship::tagname[@attr=`value`]
**Chứa thuộc tính: @attribute**
Sử dụng @ để truy  cập thuộc tính của element
VD: //tagname[@attribute='value']
**AND và OR operators**
AND - Tất cả các điều kiện phải đúng
//element[@condition1 and @condition2]
OR - Một trong các điều kiện dúng
//element[@condition1 or @condition2]
Kết hợp AND và OR
**Lấy text trong element**
text() lấy text node trực tiếp của element
//element[text()='exact text']
**normalize-space(): Chuẩn hóa khoản trắng**
Loại bỏ khoảng trắng thừa ở đầu, cuôi và giữa text.
normalize-space(string)
**contains(): Kiểm tra chứa chuỗi con**
Tìm elementt có chứa một phần text, không cần khớp chính xác
//element[contains(@attribute, 'substring')]
//elementt[contains(text(), 'substring')]
