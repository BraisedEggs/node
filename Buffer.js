// alloc  創建Buffer   会清除内存空间    例如如果A分布10个空间后  在删除   那么B就会依次去分配内存空间
const buf = Buffer.alloc(10);
// console.log(buf);

// allocUnsafe   創建的buffer 可能包含旧的內存數據  例如如果A分布10个空间后  在删除   那么B可能就会从A的从头开始分配
const buf_2 = Buffer.allocUnsafe(3);
// console.log(buf_2);


// from    数组转Buffer
const buf_3 =Buffer.from('hello')   // 字符串转数组  再转buffer
const buf_4 =Buffer.from([12,324,534])   // 十进制转2进制   再转十六进制  接收的数组元素会被视为无符号 8 位整数（0-255），超过这个范围的数值会被自动截断（取模 256）
// console.log(buf_3)
console.log(buf_4)
console.log(buf_4.toString())
