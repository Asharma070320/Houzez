import { FaRegCheckSquare, FaRegListAlt } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import {
  MdAttachFile,
  MdDateRange,
  MdEmail,
  MdNumbers,
  MdOutlineArrowDropDownCircle,
  MdOutlineRadioButtonChecked,
} from "react-icons/md";
import { RxText } from "react-icons/rx";

export const formFieldTypes = [
  {
    id: "text",
    type: "text",
    label: "Text Input",
    placeholder: "Enter text",
    icon: <RxText />,
    category: "Input",
  },
  {
    id: "textarea",
    type: "textarea",
    label: "Textarea",
    placeholder: "Enter description",
    icon: <FaRegListAlt />,
    category: "Input",
  },
  {
    id: "phone",
    type: "text",
    label: "Phone",
    placeholder: "Enter phone number",
    icon: <FiPhone />,
    category: "Input",
  },
  {
    id: "checkbox",
    type: "checkbox",
    name: "checkbox",
    label: "Checkbox",
    options: [],
    icon: <FaRegCheckSquare />,
    category: "Choice",
  },
  {
    id: "select",
    type: "select",
    label: "Dropdown",
    options: [],
    icon: <MdOutlineArrowDropDownCircle />,
    category: "Choice",
  },
  {
    id: "radio",
    type: "radio",
    label: "Radio",
    options: [],
    icon: <MdOutlineRadioButtonChecked />,
    category: "Choice",
  },
  {
    id: "date",
    type: "date",
    label: "Date",
    icon: <MdDateRange />,
    category: "Special",
  },
  {
    id: "email",
    type: "email",
    label: "Email",
    placeholder: "Enter email",
    icon: <MdEmail />,
    category: "Input",
  },
  {
    id: "file",
    type: "file",
    label: "File",
    icon: <MdAttachFile />,
    category: "Special",
  },
  {
    id: "number",
    type: "number",
    label: "Number",
    placeholder: "Enter number",
    icon: <MdNumbers />,
    category: "Input",
  },
];
