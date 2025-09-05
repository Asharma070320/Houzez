// import { Image, Pilcrow, Signature } from "lucide-react";
// import { FaRegCheckSquare, FaRegListAlt } from "react-icons/fa";
// import { FiPhone } from "react-icons/fi";
// import {
//   MdAttachFile,
//   MdDateRange,
//   MdEmail,
//   MdNumbers,
//   MdOutlineArrowDropDownCircle,
//   MdOutlineRadioButtonChecked,
// } from "react-icons/md";
// import { RxText } from "react-icons/rx";
// import SignaturePad from "../Builder/SignaturePad";
// export const RenderField = ({ field, onChange }) => {
//   switch (field.id) {
//     case "signature":
//       return (
//         <SignaturePad
//           onChange={(val) => onChange(`placeholder_${field.uniqueId}`, val)}
//         />
//       );
//   }
// };
// export const formFieldTypes = [
//   {
//     id: "text",
//     type: "text",
//     label: "Text Input",
//     placeholder: "Enter text",
//     icon: <RxText />,
//     category: "Input",
//     name: "",
//   },
//   {
//     id: "textarea",
//     type: "textarea",
//     label: "Textarea",
//     placeholder: "Enter description",
//     icon: <FaRegListAlt />,
//     category: "Input",
//     name: "",
//   },
//   {
//     id: "Paragraph Text",
//     type: "textarea",
//     label: "Paragraph Text",
//     placeholder: "Enter Paragraph",
//     icon: <Pilcrow />,
//     category: "Input",
//     name: "",
//   },
//   {
//     id: "phone",
//     type: "text",
//     label: "Phone",
//     placeholder: "Enter phone number",
//     icon: <FiPhone />,
//     category: "Input",
//     name: "",
//   },

//   {
//     id: "checkbox",
//     type: "checkbox",
//     label: "Checkbox",
//     options: [],
//     icon: <FaRegCheckSquare />,
//     category: "Choice",
//     name: "",
//   },
//   {
//     id: "select",
//     type: "select",
//     label: "Dropdown",
//     options: [],
//     icon: <MdOutlineArrowDropDownCircle />,
//     category: "Choice",
//     name: "",
//   },
//   {
//     id: "radio",
//     type: "radio",
//     label: "Radio",
//     options: [],
//     icon: <MdOutlineRadioButtonChecked />,
//     category: "Choice",
//     name: "",
//   },
//   {
//     id: "date",
//     type: "date",
//     label: "Date",
//     icon: <MdDateRange />,
//     category: "Special",
//     name: "",
//   },
//   {
//     id: "signature",
//     type: "signature",
//     label: "Signature",
//     icon: <Signature />,
//     category: "Special",
//     name: "",
//   },
//   {
//     id: "email",
//     type: "email",
//     label: "Email",
//     placeholder: "Enter email",
//     icon: <MdEmail />,
//     category: "Input",
//     name: "",
//   },
//   {
//     id: "file",
//     type: "file",
//     label: "File",
//     icon: <MdAttachFile />,
//     category: "Special",
//     name: "",
//   },
//   {
//     id: "file",
//     type: "file",
//     label: "Image",
//     icon: <Image />,
//     category: "Special",
//     name: "",
//   },
//   {
//     id: "number",
//     type: "number",
//     label: "Number",
//     placeholder: "Enter number",
//     icon: <MdNumbers />,
//     category: "Input",
//     name: "",
//   },
// ];
import { Image, Pilcrow, Signature, Type } from "lucide-react";
import { FaRegCheckSquare, FaRegListAlt } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import {
  MdAttachFile,
  MdDateRange,
  MdEmail,
  MdNumbers,
  MdOutlineArrowDropDownCircle,
  MdOutlineRadioButtonChecked,
  MdTitle,
} from "react-icons/md";
import { RxText } from "react-icons/rx";
import SignaturePad from "../Builder/SignaturePad";

export const RenderField = ({ field, onChange }) => {
  switch (field.id) {
    case "signature":
      return (
        <SignaturePad
          onChange={(val) => onChange(`placeholder_${field.uniqueId}`, val)}
        />
      );
    case "title":
      // This will be handled in the main form component
      return null;
  }
};

export const formFieldTypes = [
  {
    id: "title",
    type: "title",
    label: "Title",
    placeholder: "Enter title text",
    icon: <MdTitle />,
    category: "Display",
    name: "",
  },
  {
    id: "text",
    type: "text",
    label: "Text Input",
    placeholder: "Enter text",
    icon: <RxText />,
    category: "Input",
    name: "",
  },
  {
    id: "textarea",
    type: "textarea",
    label: "Textarea",
    placeholder: "Enter description",
    icon: <FaRegListAlt />,
    category: "Input",
    name: "",
  },
  {
    id: "Paragraph Text",
    type: "textarea",
    label: "Paragraph Text",
    placeholder: "Enter Paragraph",
    icon: <Pilcrow />,
    category: "Input",
    name: "",
  },
  {
    id: "phone",
    type: "number",
    label: "Phone",
    placeholder: "Enter phone number",
    icon: <FiPhone />,
    category: "Input",
    name: "",
  },
  {
    id: "checkbox",
    type: "checkbox",
    label: "Checkbox",
    options: [],
    icon: <FaRegCheckSquare />,
    category: "Choice",
    name: "",
  },
  {
    id: "select",
    type: "select",
    label: "Dropdown",
    options: [],
    icon: <MdOutlineArrowDropDownCircle />,
    category: "Choice",
    name: "",
  },
  {
    id: "radio",
    type: "radio",
    label: "Radio",
    options: [],
    icon: <MdOutlineRadioButtonChecked />,
    category: "Choice",
    name: "",
  },
  {
    id: "date",
    type: "date",
    label: "Date",
    icon: <MdDateRange />,
    category: "Special",
    name: "",
  },
  {
    id: "signature",
    type: "signature",
    label: "Signature",
    icon: <Signature />,
    category: "Special",
    name: "",
  },
  {
    id: "email",
    type: "email",
    label: "Email",
    placeholder: "Enter email",
    icon: <MdEmail />,
    category: "Input",
    name: "",
  },
  {
    id: "file",
    type: "file",
    label: "File",
    icon: <MdAttachFile />,
    category: "Special",
    name: "",
  },
  {
    id: "image",
    type: "image",
    label: "Image",
    icon: <Image />,
    category: "Special",
    name: "",
  },
  {
    id: "number",
    type: "number",
    label: "Number",
    placeholder: "Enter number",
    icon: <MdNumbers />,
    category: "Input",
    name: "",
  },
];
