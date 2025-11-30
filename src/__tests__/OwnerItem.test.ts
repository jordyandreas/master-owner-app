import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import OwnerItem from "../src/components/OwnerItem";

test("OwnerItem triggers callbacks", () => {
  const owner = { id: "1", name: "John Doe", cats: [] };
  const onToggle = jest.fn();
  const onMake = jest.fn();
  const onPress = jest.fn();

  const { getByText, getByA11yLabel } = render(
    <OwnerItem
      owner={owner}
      isFavorite={false}
      onToggleFavorite={onToggle}
      onMakeMaster={onMake}
      onPress={onPress}
    />
  );

  fireEvent.press(getByA11yLabel("favorite-button"));
  expect(onToggle).toHaveBeenCalled();

  fireEvent.press(getByText("Make master"));
  expect(onMake).toHaveBeenCalledWith("1");
});
