<script lang="ts">
  import { fade } from 'svelte/transition';
  import { enhance } from '$app/forms';
  import * as Form from '$lib/components/ui/field';
  import * as Card from '$lib/components/ui/card';
  import * as Alert from '$lib/components/ui/alert';
  import { Input } from '$lib/components/ui/input';
  import { Button } from '$lib/components/ui/button';
  import CircleAlertIcon from '@lucide/svelte/icons/circle-alert';
  import type { ActionData } from './$types';

  let isLogin = $state(true);
  let { form }: { form: ActionData } = $props();

</script>

<Card.Root>
  <Card.Header>
    <Card.Title>登录你的账号</Card.Title>
    <Card.Description>在下面输入您的账号或电子邮件以登录您的帐户</Card.Description>
    <Card.Action>
      {#if isLogin}
        <Button variant="link" onclick={() => isLogin = false}>注册</Button>
      {:else}
        <Button variant="link" onclick={() => isLogin = true}>登录</Button>
      {/if}
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <form method="post" action={isLogin ? '?/login' : '?/register'} use:enhance>
      <Form.Set>
        <Form.Group>
          <Form.Field>
            <Form.Label for="username">用户名/邮箱</Form.Label>
            <Input name="username" id="username" placeholder="输入用户名/邮箱" required />
          </Form.Field>
          <Form.Field>
            <Form.Label for="password">密码</Form.Label>
            <Input name="password" id="password" type="password" placeholder="输入密码" required />
          </Form.Field>
          {#if isLogin}
            <Form.Field>
              <Button type="submit">登录</Button>
            </Form.Field>
          {:else}
            <Form.Field>
              <Form.Label for="confirmPassword">确认密码</Form.Label>
              <Input name="confirmPassword" id="confirmPassword" type="password" placeholder="再次输入密码" required />
            </Form.Field>
            <Form.Field>
              <Button type="submit">注册</Button>
            </Form.Field>
          {/if}
        </Form.Group>
      </Form.Set>
    </form>
  </Card.Content>
</Card.Root>
{#if form?.incorrect}
  <div transition:fade={{ duration: 200 }}>
    <Alert.Root class="absolute -bottom-2 translate-y-full" variant="destructive">
      <CircleAlertIcon />
      <Alert.Description>
        {form.message}
      </Alert.Description
      >
    </Alert.Root>
  </div>

{/if}
