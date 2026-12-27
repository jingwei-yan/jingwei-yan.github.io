---
title: 仅由 0 和 1 组成的倍数
date: 2026-12-28
categories: [Notes, Mathematics]
note_order: 1
tags: [数论, 趣味数学, 抽屉原理]
permalink: mathematics/zero-one-multiples/
breadcrumb: false
mathjax: true
---

> 任意一个电话号码，都能找到一个正整数，使两者的乘积仅由数字 0 和 1 组成。若号码以 1、3、7、9 结尾，乘积甚至可以全由 1 组成。为什么？
>
> ——题目改编自《MoMath 谜题》

设电话号码为正整数 $n$，记 $a_i$ 为由 $i$ 个 1 组成的数。

## （1）证明乘积可以只含 0 和 1

∵ 当 $j>i$ 时，

$$
a_j-a_i=\underbrace{11\cdots1}_{j-i\text{ 个 }1}\underbrace{00\cdots0}_{i\text{ 个 }0}
$$

∴ 只需证存在正整数 $k$，使得 $a_j-a_i=nk$。

即证 $a_j$ 与 $a_i$ 除以 $n$ 的余数相同。

∵ 余数只有 $0,1,\ldots,n-1$，共 $n$ 种可能，

∴ 至多有 $n$ 个数的余数互不相同。

∴ 取 $a_1,a_2,\ldots,a_{n+1}$，必有两项余数相同（抽屉原理）。

取这两项，令 $j>i$，则

$$
nk=a_j-a_i=a_{j-i}\times 10^i.
$$

## （2）证明当号码以 1、3、7、9 结尾时，乘积可以全为 1

由（1），两边同时除以 $10^i$，得

$$
n\times\frac{k}{10^i}=a_{j-i}.
$$

∴ 只需证 $\dfrac{k}{10^i}$ 仍为整数。

∵ $n$ 以 1、3、7、9 结尾，

∴ $n$ 不含质因子 2 和 5。

又 ∵

$$
nk=a_{j-i}\times 2^i\times 5^i,
$$

∴ 右侧的 $i$ 个 2 和 $i$ 个 5 只能全部来自 $k$。

∴ $k$ 能被 $10^i$ 整除，故 $\dfrac{k}{10^i}$ 是正整数。证毕。
