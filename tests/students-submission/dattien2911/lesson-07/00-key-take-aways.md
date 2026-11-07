self: node hiện tại
parent: node cha của node hiện tại
children: node con của node hiện tại
ancestor: các node cha của node cha (tổ tiên)
descendant: các node con của node hiện tại (hậu duệ)
sibling: các node anh em cùng node cha
following: các node theo sau (k lấy node con của node hiện tại)
preceding: các node phía trước trừ các node ancestor
following-sibling: các node anh em phía sau
preceding-sibling: các node anh em phía trước

xpath advance method:
wildcard: *
theo properties: id, class, value...
and or: kết hợp 2 điều kiện xpath
innerText: text() tìm theo text trong thẻ
normalize-space(): bỏ khoảng trắng đầu cuối
contains: chứa text
starts-with: tìm text bắt đầu bằng chữ cái...
not: phủ định

xpath: axes
parent
child
ancestor
descendant
following
preceding
following-sibling
preceding-sibling

//tag/relationship::tagname[@attribute = 'value']
ex: //label[@for = 'username']/parent::div