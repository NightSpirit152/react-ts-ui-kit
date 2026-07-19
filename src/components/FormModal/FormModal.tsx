import { Form, Input, InputNumber, Modal } from "antd";
import { useEffect } from "react";
import { TFieldConfig } from "./types";

export type TFormModalProps<T extends Record<string, unknown>> = {
  open: boolean;
  title: string;
  fields: TFieldConfig[];
  initialValues?: Partial<T>;
  confirmLoading?: boolean;
  onSubmit: (values: T) => void;
  onCancel: () => void;
};

/**
 * Модалка с формой, собираемой по декларативному конфигу полей.
 * Позволяет переиспользовать одну и ту же модалку для создания/редактирования
 * разных сущностей, просто передавая другой набор fields.
 */
export const FormModal = <T extends Record<string, unknown>>({
  open,
  title,
  fields,
  initialValues,
  confirmLoading = false,
  onSubmit,
  onCancel,
}: TFormModalProps<T>) => {
  const [form] = Form.useForm<T>();

  useEffect(() => {
    if (open) {
      form.setFieldsValue(
        (initialValues ?? {}) as Parameters<typeof form.setFieldsValue>[0],
      );
    } else {
      form.resetFields();
    }
  }, [open, initialValues, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onSubmit(values as T);
    } catch {
      // Ошибка валидации — ожидаемый сценарий.
      // AntD сам покажет сообщение под полем, а onSubmit вызывать не нужно.
    }
  };

  return (
    <Modal
      open={open}
      title={title}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      okText="Сохранить"
      cancelText="Отмена"
      destroyOnHidden
    >
      <Form form={form} layout="vertical" validateTrigger="onSubmit">
        {fields.map((field) => (
          <Form.Item
            key={field.name}
            name={field.name}
            label={field.label}
            rules={
              field.required
                ? [
                    {
                      required: true,
                      message: `Поле "${field.label}" обязательно`,
                    },
                  ]
                : []
            }
          >
            {field.type === "number" ? (
              <InputNumber style={{ width: "100%" }} />
            ) : (
              <Input />
            )}
          </Form.Item>
        ))}
      </Form>
    </Modal>
  );
};
