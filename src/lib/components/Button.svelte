<script>
  import { createEventDispatcher } from 'svelte';
  const dispatch = createEventDispatcher();

  export let style = "primary";
  export let fullWidth = false;
  export let disabled = false;
  export let id = undefined;
</script>

<button
  {id}
  class="type-body type-caps"
  on:click={event => dispatch(disabled ? 'disabledclick' : 'click', event)}
  class:primary={style == "primary"}
  class:secondary={style == "secondary"}
  class:accent={style == "accent"}
  class:full-width={fullWidth}
  class:disabled
>
  <slot></slot>
</button>

<style>
  button {
    background-color: var(--color-accent);
    border: none;
    text-align: center;
    justify-content: center;
    padding: 1.25rem 4rem;
    display: flex;
    width: fit-content;
    cursor: pointer;
    transition: all 0.2s;

    @media (hover: hover) and (pointer: fine) {
      &.primary:hover:not(.disabled) {
        opacity: 0.75;
      }

      &.secondary:hover:not(.disabled) {
        opacity: 0.8;
      }

      &.accent:hover:not(.disabled) {
        background-color: var(--color-accent-hover);
      }
    }

    &.primary:active:not(.disabled) {
      opacity: 0.75;
    }

    &.secondary:active:not(.disabled) {
      opacity: 0.8;
    }

    &.accent:active:not(.disabled) {
      background-color: var(--color-accent-hover);
    }
  }

  .full-width {
    width: 100%;
  }

  .primary {
    --color-foreground: white;
    background-color: black;
    color: var(--color-foreground);
  }

  .secondary {
    --color-foreground: black;
    background-color: white;
    color: var(--color-foreground);
  }

  .accent {
    --color-foreground: black;
    background-color: var(--color-accent);
    color: var(--color-foreground);
  }

  .disabled {
    --color-foreground: white;
    cursor: not-allowed;
    color: var(--color-foreground);
    background-color: var(--color-muted);
  }
</style>
