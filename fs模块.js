// fs  主要实现对硬盘的交互
// 文件的创建 删除  重命名  移动
// 文件的写入  读取
// 对文件夹的一些操作
const fs = require("fs");
const process = require("process");
/**
 * 需求
 * 新建一个文件  座右铭.txt  写入内容  三人行，必有我师焉
 */

// 异步写入
// 参数    文件名    文件内容    options(不必须)    callback（回调函数）
// fs.writeFile("./座右铭.txt", "三人行，必有我师焉", (error) => {
//   //  写入失败   error是一个错误对象    写入成功 则是null
//   if (error) {
//     console.log("写入失败");
//     console.log("写入失败：", error); // 打印具体错误信息
//     return;
//   }
//   console.log("写入成功");
//   console.log("写入成功，文件路径：", __dirname + "/座右铭.txt"); // 显示绝对路径
// });

console.log("异步");

// 同步
// 参数  文件名   文件内容
fs.writeFileSync("./Test.txt", "测试同步写入文件");
console.log("写入成功");

/**
 * 需求
 * 在座右铭.txt  追加内容  择其善者而从之其不善者而改之
 */
// 异步
fs.appendFile("./座右铭.txt", ",择其善者而从之其不善者而改之", (error) => {
  //  写入失败   error是一个错误对象    写入成功 则是null
  if (error) {
    console.log("追加失败");
    console.log("追加失败：", error); // 打印具体错误信息
    return;
  }
  console.log("追加成功");
  console.log("追加成功，文件路径：", __dirname + "/座右铭.txt"); // 显示绝对路径
});

fs.appendFileSync("./Test.txt", "\r\n 温故而知新可以为师矣");

// 使用writeFile给文件追加内容----调用option  ---{ flag: "a" }    w===>写入模式   a==>追加模式   r==>读取模式
fs.writeFile(
  "./座右铭.txt",
  "\r\n 温故而知新可以为师矣",
  { flag: "a" },
  (error) => {
    //  写入失败   error是一个错误对象    写入成功 则是null
    if (error) {
      console.log("追加失败");
      console.log("追加失败：", error); // 打印具体错误信息
      return;
    }
    console.log("追加成功");
    console.log("追加成功，文件路径：", __dirname + "/座右铭.txt"); // 显示绝对路径
  }
);

// 流式写入
/**
 * 观书有感.txt
 */

// 创建流式对象
const ws = fs.createWriteStream("./观书有感.txt");

// 在通道内写入
ws.write("半亩方塘一鉴开。\r\n");
ws.write("天光云影共徘徊，\r\n");
ws.write("问渠那得清如许，\r\n");
ws.write("为有源头活水来。\r\n");

// 关闭通道
ws.close();

/**
 * 文件写入场景
 * 1、下载文件
 * 2、安装软件
 * 3、保存程序日志，如Git
 * 4、编辑保存文件
 * 5、视频录制
 *
 * 注意： 当持久化的文件保存的时候要想要文件写入
 */

/**
 * 需求
 * 读取 观书有感的内容
 */

// 将文件一次性读取到
// 异步读取
fs.readFile("./观书有感.txt", (error, data) => {
  if (error) {
    console.log("读取文件失败===>", error);
    return;
  }
  console.log(data);
  //  转字符串
  console.log(data.toString());
});

// 同步读取
const data = fs.readFileSync("./观书有感.txt");
console.log("data", data);

/**
 * 读取文件应用场景
 * 1、电脑开机
 * 2、程序运行
 * 3、查看图片
 * 4、播放视频
 * 5、播放音乐
 * 6、Git查看日志
 * 7、上传文件
 * 8、查看聊天记录
 * 9、编辑器打开文件
 */

//  流式读取 一块一块的读取
// 绑定读取流对象
const readStream = fs.createReadStream("./自制片头.mp4");

// 绑定data 事件    chunk
readStream.on("data", (chunk) => {
  //   console.log(chunk); //  65536===>64KB
  //   console.log(chunk.length);
});

// end  可选事件
readStream.on("end", () => {
  console.log("读取完成");
});

/**
 * 复制文件
 * 将自制片头复制一份出来
 */
// 第一种方案
const videoData = fs.readFileSync("./自制片头.mp4");
fs.writeFileSync("./自制片头_2.mp4", videoData);
console.log("第一次复制");
console.log(process.memoryUsage());

// 第二种方案  流式
const videoData2 = fs.createReadStream("./自制片头.mp4");
const writeData2 = fs.createWriteStream("./自制片头_3.mp4");
// videoData2.on("data", (chunk) => {
//   writeData2.write(chunk);
// });

// videoData2.on("end", () => {
//   console.log("第二次复制");
//   console.log(process.memoryUsage());
// });

// 或者使用管道复制
videoData2.pipe(writeData2);

/**
 * 重命名和移动文件
 */
fs.rename("./自制片头_4.mp4", "./自制片头重命名的_4.mp4", (error) => {
  if (error) {
    console.log("重名民失败===>", error);
    return;
  }
  console.log("重名民成功");
});

// 文件的移动
fs.rename(
  "./自制片头重命名的_4.mp4",
  "./有关node/自制片头重命名的_4.mp4",
  (error) => {
    if (error) {
      console.log("文件移动失败===>", error);
      return;
    }
    console.log("文件移动成功");
  }
);

/**
 * 删除
 */
// unlinkSync
fs.unlink("./删除文件.txt", (error) => {
  if (error) {
    console.log("删除文件失败===>", error);
    return;
  }
  console.log("删除文件成功");
});

// rmSync
fs.rm("./删除文件2.txt", (error) => {
  if (error) {
    console.log("删除文件失败===>", error);
    return;
  }
  console.log("删除文件成功");
});

/**
 *创建文件夹
 */
fs.mkdir("./html", (error) => {
  if (error) {
    console.log("创建文件夹失败===>", error);
    return;
  }
  console.log("创建文件夹成功1");
});

// 递归创建文件夹  options===>{ recursive: true }
fs.mkdir("./html2/c/d", { recursive: true }, (error) => {
  if (error) {
    console.log("创建文件夹失败===>", error);
    return;
  }
  console.log("创建文件夹成功2");
});

/**
 *读取文件夹
 */

fs.readdir("./有关node", (error, data) => {
  if (error) {
    console.log("读取文件夹失败===>", error);
    return;
  }
  console.log("读取文件夹成功===>", data);
});

fs.readdir("./", (error, data) => {
  if (error) {
    console.log("读取文件夹失败===>", error);
    return;
  }
  console.log("读取文件夹成功===>", data);
});

/**
 *删除文件夹
 */

fs.rmdir("./html", (error) => {
  if (error) {
    console.log("删除文件夹失败1===>", error);
    return;
  }
  console.log("删除文件夹成功1");
});

// 递归删除文件夹   不推荐删除
// fs.rmdir("./html2", { recursive: true }, (error) => {
//   if (error) {
//     console.log("递归删除文件夹失败2===>", error);
//     return;
//   }
//   console.log("递归删除文件夹成功2");
// });

// 递归建议使用
fs.rm("./html2", { recursive: true }, (error) => {
  if (error) {
    console.log("递归删除文件夹失败2===>", error);
    return;
  }
  console.log("递归删除文件夹成功2");
});

/**
 * 查看文件状态
 */
fs.stat("./自制片头.mp4", (error, data) => {
  if (error) {
    console.log("查看文件状态失败===>", error);
    return;
  }
  console.log("查看文件状态成功===>", data);

  // 获取文件类型
  //   isFile  判断是不是文件
  console.log(data.isFile());
  //   isDirectory   判断是不是文件夹
  console.log(data.isDirectory());
});


/**
 * 对于node js来说相对目录是你命令行的工作目录  而不是按照你文件的目录走
 * 使用绝对路径
 * 绝对路径   全部变量  保存的是   所在文件的所在目录的绝对路径
 * _dirname
 */