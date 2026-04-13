* 第一轮：
设计一个名为“一键物理”的综合性交互式网站，该网站需包含先进的 3D 动画、专业的网页设计元素以及适用于所有设备的友好用户界面。技术选型采用node.js和next.js框加，使用sqlite数据库。网站应包含以下功能：
 1. **用户身份验证：**
 - 实现注册和登录系统，将用户凭据安全地存储在数据库中。确保用户登录后，无需重新输入凭据即可在不同会话中保持登录状态。
 2. **内容结构：**
 - 组织涵盖 6 至 12 年级物理理论和章节的内容，包括高等物理和应用物理。
 - 在侧边栏菜单中显示所有章节，方便用户导航，用户点击章节即可访问其特定主题。
 3. **视觉设计：**
 - 使用金色、灰色、白色、黑色和灰色的配色方案。
 - 融入与物理主题相关的高质量 3D 动画和图表。从可靠的在线资源中获取图表和相关视觉内容。
 4. **互动元素：**
 - 添加 3D 旋转图表和悬停效果，以增强用户参与度。
 - 为每个章节添加模拟师生对话的动画视频和播客。
 5. **其他功能：**
 - 创建专门的用户详情和账户管理页面。
 - 确保所有动画、文本效果和互动元素都经过精心打磨，并体现出高度的专业性。
 6. **内容获取：**
 - 从信誉良好的在线平台获取全面的物理理论、图表和教育资源，并提供这些资源的链接以供参考。
 7. **用户体验：**
 - 确保网站高度用户友好，并可在各种设备上访问，为用户提供流畅的体验。
 致力于打造一个视觉效果惊艳且寓教于乐的平台，通过创新的设计和互动性，让用户沉浸于物理学的奇妙世界。

 * 第二轮：
 有几个功能你没有完成或有问题:
   - 登录后的主页面“一键物理”和“演示用户”标签上方有一大块区域是黑色空区域。
   - 点击“n年级”下方的课程有报错：
```
    Unhandled Runtime Error
    SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
```
* 第三轮：
下面两个问题仍然存在:
   - 登录后的主页面“一键物理”和“演示用户”标签上方有一大块区域是黑色空区域。
   - 点击“n年级”下方的课程有报错：
```
   net::ERR_ABORTED http://localhost:3003/dashboard?_rsc=1586t

at fetchServerResponse (webpack-internal:///(app-pages-browser)/./node_modules/next/dist/client/components/router-reducer/fetch-server-response.js:53:26)
at refreshReducer (webpack-internal:///(app-pages-browser)/./node_modules/next/dist/client/components/router-reducer/reducers/refresh-reducer.js:28:66)
at clientReducer (webpack-internal:///(app-pages-browser)/./node_modules/next/dist/client/components/router-reducer/router-reducer.js:36:58)
at action (webpack-internal:///(app-pages-browser)/./node_modules/next/dist/shared/lib/router/action-queue.js:148:54)
at runAction (webpack-internal:///(app-pages-browser)/./node_modules/next/dist/shared/lib/router/action-queue.js:46:37)
at runRemainingActions (webpack-internal:///(app-pages-browser)/./node_modules/next/dist/shared/lib/router/action-queue.js:29:12)
at handleResult (webpack-internal:///(app-pages-browser)/./node_modules/next/dist/shared/lib/router/action-queue.js:64:8)
net::ERR_ABORTED http://localhost:3003/chapter/cmnsme8x4000p5bo6lzmm1j2k?_rsc=1c6xz

SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON

The above error occurred in the <ForwardRef> component:

Warning: Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://reactjs.org/link/setstate-in-render%s HotReload ForwardRef(Canvas) ForwardRef(Canvas)

The above error occurred in the <NotFoundErrorBoundary> component:
```
