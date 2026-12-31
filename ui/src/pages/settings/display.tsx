import { useDashboardPreferences, useSetTitle } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { SIDEBAR_RESOURCES, UsableResource } from "@/resources";
import { Group, Stack, Switch, Text } from "@mantine/core";

export default function SettingsDisplay() {
  useSetTitle("Display");
  const { preferences, updatePreference } = useDashboardPreferences();
  const hiddenResources = preferences.hiddenResources ?? [];

  const setResourceVisible = (
    type: UsableResource,
    visible: boolean,
  ) => {
    const next = visible
      ? hiddenResources.filter((hidden) => hidden !== type)
      : [...hiddenResources.filter((hidden) => hidden !== type), type];
    updatePreference("hiddenResources", next);
  };

  return (
    <Stack gap="md">
      <Text size="lg" fw={600}>
        Resources
      </Text>
      <Text c="dimmed" size="sm">
        Choose which resource types appear in the sidebar and dashboard.
      </Text>
      <Stack gap="xs">
        {SIDEBAR_RESOURCES.map((type) => {
          const Icon = ICONS[type];
          return (
            <Group
              key={type}
              justify="space-between"
              className="bordered-light"
              bdrs="sm"
              px="md"
              py="sm"
            >
              <Group gap="sm">
                <Icon size="1rem" />
                <Text>
                  {type === "ResourceSync" ? "Resource Sync" : type}
                </Text>
              </Group>
              <Switch
                aria-label={`Show ${type}`}
                checked={!hiddenResources.includes(type)}
                onChange={(event) =>
                  setResourceVisible(type, event.currentTarget.checked)
                }
              />
            </Group>
          );
        })}
      </Stack>
    </Stack>
  );
}
