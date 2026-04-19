/**
 * fetchModel - Fetch a model from the web server.
 * @param {string} url - Đường dẫn API cần gọi (ví dụ: "/user/list")
 * @returns {Promise} - Trả về một Promise chứa dữ liệu lấy được
 */
function fetchModel(url) {
  return new Promise(function (resolve, reject) {
    // Gọi API bằng lệnh fetch
    fetch(url)
      .then((response) => {
        // Nếu HTTP status không phải 200 OK (ví dụ: 404, 500), ném ra lỗi
        if (!response.ok) {
          return reject(new Error(response.statusText || "Lỗi khi gọi API"));
        }
        // Biến cục dữ liệu thô thành định dạng JSON dễ đọc
        return response.json();
      })
      .then((data) => {
        // Trả dữ liệu về cho Component (thường thầy giáo sẽ bọc data trong 1 object)
        resolve({ data: data }); 
      })
      .catch((error) => {
        // Bắt các lỗi về mạng (mất mạng, server sập...)
        reject(error);
      });
  });
}

export default fetchModel;