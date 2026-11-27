import { isFirebaseConfigured } from "@/lib/firebase";
import { useAuthStore } from "@/store/useAuthStore";
import { Button, Group, Text } from "@/ui";
import { Avatar, Loader, Menu } from "@mantine/core";
import { LogIn, LogOut, User } from "lucide-react";

export function AuthButton() {
  const user = useAuthStore((state) => state.user);
  const isAuthLoading = useAuthStore((state) => state.isAuthLoading);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const signOut = useAuthStore((state) => state.signOut);

  if (!isFirebaseConfigured) return null;

  if (isAuthLoading) {
    return <Loader size="xs" />;
  }

  if (user) {
    return (
      <Menu shadow="md" width={220} position="bottom-end">
        <Menu.Target>
          <Button
            variant="subtle"
            size="compact-sm"
            leftSection={
              user.photoURL ? (
                <Avatar src={user.photoURL} size={20} radius="xl" />
              ) : (
                <User size={16} />
              )
            }
          >
            <Text size="sm" truncate style={{ maxWidth: 120 }}>
              {user.displayName ?? user.email ?? "Konto"}
            </Text>
          </Button>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Label>
            <Group gap="xs">
              {user.photoURL && (
                <Avatar src={user.photoURL} size={24} radius="xl" />
              )}
              <div>
                <Text size="sm" weight="semibold" lineClamp={1}>
                  {user.displayName ?? "Użytkownik"}
                </Text>
                {user.email && (
                  <Text size="xs" color="muted" lineClamp={1}>
                    {user.email}
                  </Text>
                )}
              </div>
            </Group>
          </Menu.Label>
          <Menu.Divider />
          <Menu.Item
            leftSection={<LogOut size={14} />}
            color="red"
            onClick={signOut}
          >
            Wyloguj się
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    );
  }

  return (
    <Button
      variant="subtle"
      size="compact-sm"
      leftSection={<LogIn size={16} />}
      onClick={signInWithGoogle}
    >
      Zaloguj przez Google
    </Button>
  );
}
