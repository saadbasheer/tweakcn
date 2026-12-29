import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTheme, updateTheme, deleteTheme } from "@/actions/themes";
import { themeKeys } from "./use-themes-data";
import { ThemeStyles, Theme } from "@/types/theme";
import { toast } from "@/components/ui/use-toast";
import { useThemePresetStore } from "@/store/theme-preset-store";
import posthog from "posthog-js";
import { useRouter } from "next/navigation";

function handleMutationError(error: Error, operation: string) {
  console.error(`Theme ${operation} failed:`, error);

  toast({
    title: "Error",
    description: `Failed to ${operation} theme. Please try again.`,
    variant: "destructive",
  });
}

export function useCreateTheme() {
  const queryClient = useQueryClient();
  const { registerPreset } = useThemePresetStore();

  return useMutation({
    mutationFn: createTheme,
    onSuccess: (data: Theme) => {
      queryClient.invalidateQueries({ queryKey: themeKeys.all });

      registerPreset(data.id, {
        label: data.name,
        source: "SAVED" as const,
        createdAt: data.createdAt.toISOString(),
        styles: data.styles,
      });

      toast({
        title: "Theme created",
        description: `"${data.name}" has been created successfully.`,
      });

      posthog.capture("CREATE_THEME", {
        theme_id: data.id,
        theme_name: data.name,
      });
    },
    onError: (error: Error) => handleMutationError(error, "create"),
  });
}

export function useUpdateTheme() {
  const queryClient = useQueryClient();
  const { updatePreset } = useThemePresetStore();

  return useMutation({
    mutationFn: updateTheme,
    onSuccess: (data: Theme) => {
      queryClient.setQueryData(themeKeys.detail(data.id), data);
      queryClient.setQueryData(themeKeys.list({}), (old: Theme[] | undefined) => {
        if (!old) return [data];
        return old.map((theme) => (theme.id === data.id ? data : theme));
      });

      updatePreset(data.id, {
        label: data.name,
        source: "SAVED" as const,
        createdAt: data.createdAt.toISOString(),
        styles: data.styles,
      });

      toast({
        title: "Theme updated",
        description: `"${data.name}" has been updated successfully.`,
      });

      posthog.capture("UPDATE_THEME", {
        theme_id: data.id,
        theme_name: data.name,
      });
    },
    onError: (error: Error) => handleMutationError(error, "update"),
  });
}

export function useDeleteTheme() {
  const queryClient = useQueryClient();
  const { unregisterPreset } = useThemePresetStore();
  const router = useRouter();

  return useMutation({
    mutationFn: deleteTheme,
    onSuccess: (_, themeId: string) => {
      queryClient.invalidateQueries({ queryKey: themeKeys.all });
      queryClient.removeQueries({ queryKey: themeKeys.detail(themeId) });

      unregisterPreset(themeId);

      toast({
        title: "Theme deleted",
        description: "Theme has been deleted successfully.",
      });

      posthog.capture("DELETE_THEME", {
        theme_id: themeId,
      });

      router.push("/editor/theme");
    },
    onError: (error: Error) => handleMutationError(error, "delete"),
  });
}
