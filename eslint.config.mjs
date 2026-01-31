import eslint from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import eslintPrettier from "eslint-plugin-prettier";
import eslintPluginVue from "eslint-plugin-vue";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

// 前端配置
const frontendConfig = {
  files: ["apps/frontend/monitor/**/*.{js,ts,vue,jsx,tsx}"], // 要检测的文件
  ignores: ["apps/frontend/monitor/src/components/ui/**/*"], // 忽略的文件
  extends: [...eslintPluginVue.configs["flat/recommended"]], // vue 的配置
  languageOptions: {
    ecmaVersion: 2020, // 使用es2020
    sourceType: "module", // 使用模块化
    globals: {
      // 添加全局变量, globals.browser -> 会引入一下前端的全局变量
      ...globals.browser // 不加的话，例如 console.log这种挂到window上方法会报错
    },
    parserOptions: {
      // 解析器配置
      ecmaFeatures: {
        jsx: true
      }
    },
    parser: tseslint.parser
  },
  plugins: {
    // 插件
    "react-hooks": reactHooks,
    "react-refresh": reactRefresh // 一个 React 的热更新工具， 哪里变了， 就会重新渲染
  },
  rules: {
    // 配置一些插件带的规则
    ...reactHooks.configs.recommended.rules, // 添加react-hooks的规则
    "react-refresh/only-export-components": [
      // 添加react-refresh的规则
      "warn",
      {
        allowConstantExport: true // 允许导出常量
      }
    ]
    // "no-console": "error", // 禁止使用console
  }
};

// 后端配置
const backendConfig = {
  files: ["apps/backend/**/*.{js,ts}"], // 要检测的文件
  languageOptions: {
    globals: {
      ...globals.node // 添加全局变量, globals.node -> 会引入node下的全局变量
    },
    parser: tseslint.parser
  },
  rules: {
    "no-unused-vars": "off", // 未使用的变量不警告
    "no-undef": "error" // 未定义的变量不警告
  }
};

// 忽略文件
const ignores = [
  "dist", // 忽略dist目录, 打包的文件
  "node_modules", // 忽略node_modules目录, 存放的都是依赖包
  "build", // 忽略build目录, 存放的都是打包后的文件
  "**/*.js",
  "**/*.mjs", // mjs是配置文件， 不去检测
  "**/*.d.ts", // d.ts是类型声明文件， 不去检测
  "eslint.config.mjs", // 忽略eslint.config.mjs文件, 存放的都是eslint的配置文件
  "apps/frontend/monitor/src/components/ui/**/*" // 用了shadcn, 它会自动生成src/components/ui这个文件夹， 就是一些ui库
];

export default tseslint.config(
  // 通用配置
  {
    ignores,
    extends: [eslint.configs.recommended, ...tseslint.configs.recommended],
    plugins: {
      prettier: eslintPrettier
      // "simple-import-sort": importSort
    },
    rules: {
      "prettier/prettier": "error",
      "@typescript-eslint/no-explicit-any": "off", // 忽略any类型
      "@typescript-eslint/no-unused-vars": "off" // 未使用的变量不警告
      // "simple-import-sort/imports": "error",
      // "simple-import-sort/exports": "error"
    }
  },
  // 前端配置
  frontendConfig,
  // 后端配置
  backendConfig
);
