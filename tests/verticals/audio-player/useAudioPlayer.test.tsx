import { render, fireEvent, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useAudioPlayer } from "../../../src/verticals/audio-player";
function Player() {
  const { play, panel } = useAudioPlayer();
  return (
    <>
      <button onClick={() => play("Episode", "https://example.org/a")}>
        Start
      </button>
      {panel}
    </>
  );
}
it("offers reload after an expired asset and clears the error on playback", () => {
  const mock = vi
    .spyOn(HTMLMediaElement.prototype, "play")
    .mockResolvedValue(undefined);
  try {
    const { container } = render(<Player />);
    fireEvent.click(screen.getByText("Start"));
    const audio = container.querySelector("audio")!;
    fireEvent.error(audio);
    expect(screen.getByRole("button", { name: /neu laden/i })).toBeTruthy();
    fireEvent.playing(audio);
    expect(screen.queryByRole("status")).toBeNull();
  } finally {
    mock.mockRestore();
  }
});
