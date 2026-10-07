# Selector advance

## 1. Dom
### Dom relation
- ```self```: node hiện tại
- ```parent```: node cha (phía trên trực tiếp của node hiện tại)
- ```children```: node con (phía dưới trực tiếp của node hiện tại)
- ```ancestor```: node tổ tiên (các node phía trên trực hệ)
- ```descendant```: node hậu duệ (các node phía sau trực hệ)
- ```sibling```: node anh em (các node đồng cấp và cùng cha)
- ```following```: node theo sau (các node bên dưới không bao gồm con của node hiện tại)
- ```preceding```: node phía trước (các node bên trên không bao gồm các node tổ tiên)
- ```following-sibling```: anh em phía sau 
-```preceding-sibling```: anh em phía trước

## 2. XPath

XPath **axes method** là phương pháp để điều hướng và chọn các node trong cây DOM dựa trên mối quan hệ các node với nhau

- **Wild card**: Khớp tất cả (Đại diện cho các thẻ)

- **Child**: Con trực tiếp

    VD: 
    ``` 
    Tìm tất cả button 
    //form[@id='test form']/child::button
    ```
- **Descendant**: Tất cả con cháu
- **Parent**: Tìm cha
- **Ancestor**: Tìm tổ tiên
- **Following-sibling**: Anh em phía sau
- **Preceding-sibling**: Anh em phía trước
- **Following**: Tất cả node sau trong document
- **ancestor-or-self**: Tổ tiên hoặc chính nó
- **preceding**: Tất cả node trước trong document
- **Descendant-or-self**: Con cháu hoặc chính nó
    ```
    Cấu trúc: 
    //tag/relationship :: tagname[@attr='value']
    ```
- **Chứa thuộc tính: @attribute**: Sử dụng @ để truy cập thuộc tính của element

- **AND và OR**: kết hợp các điều kiện 
    ```
    //element[@condition1 and (or) @condition2]
    ```
- **Text()**: Lấy text node trực tiếp của element
    ```
    //element[text()='exact text']
    ```
- **Normalize-space()**: Chuẩn hóa khoảng trắng
- **contains()**: Kiểm tra chứa chuỗi con
    ```
    //element[contains(@attribute, 'sub string')]
    ```