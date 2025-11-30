import useFavorites from "../src/hooks/useFavorites";
import { renderHook, act } from "@testing-library/react-hooks";
import AsyncStorage from "@react-native-async-storage/async-storage";

describe("useFavorites", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("toggles favorites correctly", async () => {
    const { result } = renderHook(() => useFavorites());

    // add "123"
    act(() => {
      result.current.toggle("123");
    });

    expect(result.current.isFavorite("123")).toBe(true);

    // remove "123"
    act(() => {
      result.current.toggle("123");
    });

    expect(result.current.isFavorite("123")).toBe(false);
  });

  test("persists favorites to storage", async () => {
    const { result, waitForNextUpdate } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggle("abc");
    });

    const stored = JSON.parse(
      await AsyncStorage.getItem("masterOwnerApp:favorites_v1")
    );
    expect(stored).toEqual(["abc"]);
  });
});
