<script lang="ts">
  import { enhance } from '$app/forms';
  import * as Form from '$lib/components/ui/field';
  import { Input } from '$lib/components/ui/input';
  import { Button } from '$lib/components/ui/button';
  import * as Card from '$lib/components/ui/card';
  import type { ActionData } from '../../../../.svelte-kit/types/src/routes/$types';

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
    {#if isLogin}
      <form method="post" action="?/login" use:enhance>
        <Form.Set>
          <Form.Group>
            <Form.Field>
              <Form.Label for="username">用户名/邮箱</Form.Label>
              <Input id="username" placeholder="输入用户名/邮箱" />
            </Form.Field>
            <Form.Field>
              <Form.Label for="password">密码</Form.Label>
              <Input id="password" type="password" placeholder="输入密码" />
            </Form.Field>
            <Form.Field>
              <Button type="submit">登录</Button>
            </Form.Field>
          </Form.Group>
        </Form.Set>
      </form>
    {:else}
      <form method="post">
        <Form.Set>
          <Form.Group>
            <Form.Field>
              <Form.Label for="username">用户名/邮箱</Form.Label>
              <Input id="username" placeholder="输入用户名/邮箱" />
            </Form.Field>
            <Form.Field>
              <Form.Label for="password">密码</Form.Label>
              <Input id="password" type="password" placeholder="输入密码" />
            </Form.Field>
            <Form.Field>
              <Form.Label for="password">确认密码</Form.Label>
              <Input id="password" type="password" placeholder="再次输入密码" />
            </Form.Field>
            <Form.Field>
              <Button type="submit">注册</Button>
            </Form.Field>
          </Form.Group>
        </Form.Set>
      </form>
    {/if}
  </Card.Content>
</Card.Root>