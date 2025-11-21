# 图书管理系统

基于 Vue3 + TypeScript + Vuetify 的图书管理系统。

## 功能特性

- ✅ 用户注册和登录
- ✅ 图书列表展示（卡片式布局）
- ✅ 图书搜索功能
- ✅ 添加图书（支持上传封面和文件）
- ✅ 编辑图书
- ✅ 查看图书详情
- ✅ 删除图书
- ✅ 响应式设计

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - 类型安全的 JavaScript
- **Vuetify 3** - Material Design 组件框架
- **Vue Router 4** - 官方路由管理器
- **Pinia** - 状态管理
- **Axios** - HTTP 客户端
- **Vite** - 构建工具

## 项目结构

```
book-management-system-frontend/
├── src/
│   ├── api/           # API 接口
│   ├── components/    # 公共组件
│   ├── composables/   # 组合式函数
│   ├── plugins/       # 插件配置
│   ├── router/        # 路由配置
│   ├── store/         # Pinia 状态管理
│   ├── types/         # TypeScript 类型定义
│   ├── views/         # 页面组件
│   │   ├── auth/      # 认证页面
│   │   └── books/     # 图书管理页面
│   ├── App.vue
│   └── main.ts
├── public/
└── package.json
```

## 安装和运行

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```
VITE_API_BASE_URL=http://localhost:3000/api
```

## API 接口

### 认证接口

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户登出

### 图书接口

- `GET /api/books` - 获取图书列表（支持 search 参数）
- `GET /api/books/:id` - 获取图书详情
- `POST /api/books` - 创建图书
- `PUT /api/books/:id` - 更新图书
- `DELETE /api/books/:id` - 删除图书

## 使用说明

1. **注册/登录**: 首次使用需要注册账号，然后登录
2. **添加图书**: 点击"添加图书"按钮，填写图书信息并上传封面和文件
3. **搜索图书**: 在搜索框中输入书名进行搜索
4. **查看详情**: 点击卡片上的"查看"按钮查看图书详情
5. **编辑图书**: 点击卡片上的"编辑"按钮修改图书信息
6. **删除图书**: 点击卡片上的删除图标删除图书

## 注意事项

- 需要后端 API 支持，确保后端服务正常运行
- 文件上传支持图片（封面）和文档（PDF、EPUB、TXT、DOC、DOCX）
- Token 存储在 localStorage 中
- 未登录用户会被重定向到登录页

## License

MIT
