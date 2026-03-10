var a = 1
var b =2;
let i= 0 ;
// O là ký hiệu dùng để mô tả độ phức tạp của thuật toán, thường được sử dụng để đánh giá hiệu suất của một thuật toán. Nó cho biết cách mà thời gian thực thi hoặc không gian bộ nhớ của thuật toán tăng lên khi kích thước của dữ liệu đầu vào tăng lên.
// N là kích thước của dữ liệu đầu vào, thời gian thực thi tăng lên theo cấp số nhân khi kích thước của dữ liệu đầu vào tăng lên
// O(C) C: Constants, thời gian thực thi không phụ thuộc vào kích thước của dữ liệu đầu vào
while(i<10){
    i=i+1;
    console.log(i);
}

// O(N) N: Linear, thời gian thực thi tăng lên tuyến tính khi kích thước của dữ liệu đầu vào tăng lên
// O(N) N+5, thời gian thực thi tăng lên tuyến tính khi kích thước của dữ liệu đầu vào tăng lên, 
// nhưng có thêm một hằng số 5, điều này không ảnh hưởng đến độ phức tạp của thuật toán, vẫn được coi là O(N)
// nhưng tốc độ thực thi sẽ nhanh hơn so với O(N) N, vì nó chỉ cần thực hiện một phần của vòng lặp so với O(N) N
while(i<10){
    i=i+5;
    console.log(i);
}

