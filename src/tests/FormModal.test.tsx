import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormModal } from "../components/FormModal/FormModal";
import { TFieldConfig } from "../components/FormModal/types";

type TValues = {
  name: string;
};

describe("FormModal", () => {
  const fields: TFieldConfig[] = [
    { name: "name", label: "Название", type: "text", required: true },
  ];

  it("не вызывает onSubmit, если обязательное поле пустое", async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(
      <FormModal<TValues>
        open
        title="Тест"
        fields={fields}
        onSubmit={onSubmit}
        onCancel={jest.fn()}
      />,
    );

    await user.click(screen.getByText("Сохранить"));

    expect(
      await screen.findByText('Поле "Название" обязательно'),
    ).toBeInTheDocument();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("вызывает onSubmit с введёнными значениями", async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();

    render(
      <FormModal<TValues>
        open
        title="Тест"
        fields={fields}
        onSubmit={onSubmit}
        onCancel={jest.fn()}
      />,
    );

    await user.type(screen.getByLabelText("Название"), "Парацетамол");
    await user.click(screen.getByText("Сохранить"));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ name: "Парацетамол" }),
      );
    });
  });
});
