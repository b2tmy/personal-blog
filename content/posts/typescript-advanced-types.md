---
title: "TypeScript 高级类型技巧"
date: "2026-07-21"
excerpt: "探索 TypeScript 中的高级类型，包括条件类型、映射类型和模板字面量类型。"
tags: ["TypeScript", "技术", "前端"]
coverImage: ""
---

## TypeScript 高级类型

TypeScript 的类型系统非常强大，掌握高级类型可以让你的代码更加类型安全。

### 条件类型

```typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<string>;  // true
type B = IsString<number>;  // false
```

### 映射类型

```typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

interface User {
  name: string;
  age: number;
}

type ReadonlyUser = Readonly<User>;
// { readonly name: string; readonly age: number; }
```

### 模板字面量类型

```typescript
type EventName<T extends string> = `on${Capitalize<T>}`;

type ClickEvent = EventName<'click'>;  // 'onClick'
type ChangeEvent = EventName<'change'>; // 'onChange'
```

### 实用工具类型

| 类型 | 作用 |
|------|------|
| `Partial<T>` | 所有属性变为可选 |
| `Required<T>` | 所有属性变为必选 |
| `Pick<T, K>` | 选取指定属性 |
| `Omit<T, K>` | 排除指定属性 |

TypeScript 的类型系统值得深入探索，它能帮助我们在编译阶段就发现潜在问题。
