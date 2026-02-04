"use client";

import type { ComponentType } from "react";
import type { IconBaseProps } from "react-icons";
import {
  FiMoon,
  FiSun,
  FiSearch,
  FiSettings,
  FiUser,
  FiHome,
  FiArrowLeft
} from "react-icons/fi";

const _ICONS = {
  moon: FiMoon,
  sun: FiSun,
  search: FiSearch,
  settings: FiSettings,
  user: FiUser,
  home: FiHome,
  back: FiArrowLeft
} as const;

export type GenericIconName = keyof typeof _ICONS;

type Props = IconBaseProps & {
  name: GenericIconName;
  fallbackName?: GenericIconName;
};

export default function GenericIcon({ name, fallbackName = "user", ...props }: Props) {
  const Icon = (_ICONS[name] ?? _ICONS[fallbackName]) as ComponentType<IconBaseProps>;
  return <Icon {...props} />;
}
