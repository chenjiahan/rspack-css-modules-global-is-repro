# Rspack CSS Modules `:global` selector repro

This is a minimal Rspack reproduction for a CSS Modules selector rewrite bug involving `:global` inside an `:is()` selector.

The source uses the smallest failing selector shape:

```less
:is(.order-table :global .product-header, .order-table :global .product-row) {
  display: grid;
}
```

This is the selector shape produced from a Less `:global { ... }` block after selector optimization in the original Rsbuild/Rspack pipeline:

```less
.order-table {
  :global {
    .product-header,
    .product-row {
      display: grid;
    }
  }
}
```

## Reproduce

```bash
pnpm install
pnpm reproduce
```

`pnpm reproduce` is expected to fail after printing the generated CSS.

The generated CSS contains an invalid second selector branch:

```css
:is(.order-table-xxxxxx .product-header,.order-table .product-row){...}
```

Expected:

```css
:is(.order-table-xxxxxx .product-header,.order-table-xxxxxx .product-row){...}
```

In the original Less `:global { ... }` source, disabling selector optimization avoids producing this failing `:is(...)` shape.
