import { UPDATE_FIELD_VALUE,SET_ACTIVE_FIELD, CLEAR_ACTIVE_FIELD } from "./action";
const initialSchema = {
  documentId: "doc_india_post_2026",
  documentTitle: "Bank Service Request",
  fields: [
    {
      id: "cifId",
      label: "CIF ID",
      type: "text",
      value: "321502150",
      validation: { required: true, matches: "^[0-9]+$" },
      boundingBox: { page: 1, top: 13.5, left: 14.5, width: 28.0, height: 3.2 }
    },
    {
      id: "accountId",
      label: "Primary Account ID",
      type: "text",
      value: "4458312548",
      validation: { required: true, matches: "^[0-9]+$" },
      boundingBox: { page: 1, top: 17.2, left: 14.5, width: 32.0, height: 3.2 }
    },
    {
      id: "applicationDate",
      label: "Application Date",
      type: "text", // Formatted Text input to handle the physical slash string spacing
      value: "01/08/2019",
      validation: { required: true },
      boundingBox: { page: 1, top: 13.5, left: 65.0, width: 20.0, height: 3.2 }
    },
    {
      id: "applicantName",
      label: "Applicant's Name (Block Letters)",
      type: "text",
      value: "RJKULTHEEP",
      validation: { required: true, min: 3 },
      boundingBox: { page: 1, top: 23.0, left: 14.5, width: 70.0, height: 3.5 }
    },
    {
      id: "atmCardRequiredFor",
      label: "ATM Card Required For",
      type: "radio",
      value: "Self",
      options: ["Self", "Joint B Account Holder", "Not Needed"],
      validation: { required: true },
      boundingBox: { page: 1, top: 29.5, left: 14.5, width: 70.0, height: 3.5 }
    },
    {
      id: "panNumber",
      label: "PAN Number",
      type: "text",
      value: "FTF8512GM",
      validation: { required: true, matches: "^[A-Z]{5}[0-9]{4}[A-Z]{1}$" },
      boundingBox: { page: 1, top: 37.0, left: 14.5, width: 30.0, height: 3.2 }
    },
    {
      id: "emailId",
      label: "Email ID",
      type: "email",
      value: "kultheepri@gmail.com",
      validation: { required: true, email: true },
      boundingBox: { page: 1, top: 37.0, left: 48.0, width: 38.0, height: 3.2 }
    },
    {
      id: "mobileNumber",
      label: "Mobile Number",
      type: "text",
      value: "6378951260",
      validation: { required: true, matches: "^[0-9]{10}$" },
      boundingBox: { page: 1, top: 42.5, left: 14.5, width: 30.0, height: 3.2 }
    },
    {
      id: "dob",
      label: "Date of Birth (DD-MM-YYYY)",
      type: "text",
      value: "06-03-1976",
      validation: { required: true },
      boundingBox: { page: 1, top: 42.5, left: 48.0, width: 38.0, height: 3.2 }
    },
    {
      id: "motherMaidenName",
      label: "Mother's Maiden Name",
      type: "text",
      value: "Rejina",
      validation: { required: true },
      boundingBox: { page: 1, top: 48.0, left: 35.0, width: 51.0, height: 3.2 }
    },
    {
      id: "serviceRequirements",
      label: "Services Required Selection Matrix",
      type: "select",
      value: "Internet Banking and Mobile Banking",
      options: [
        "Instant ATM Card",
        "New Personalized ATM card",
        "Replacement with Instant ATM card",
        "ATM card PIN request",
        "ATM card hot-listing/closure request",
        "Internet Banking and Mobile Banking",
        "Internet Banking",
        "SMS Banking"
      ],
      validation: { required: true },
      boundingBox: { page: 1, top: 62.0, left: 14.5, width: 71.0, height: 18.0 }
    },
    {
      id: "linkedSecondaryAccounts",
      label: "Secondary Linked Accounts (SB Account IDs)",
      type: "text",
      value: "",
      validation: { required: false },
      boundingBox: { page: 1, top: 85.0, left: 45.0, width: 40.0, height: 6.0 }
    }
  ]
};

const initialState = {
  schema: initialSchema,
  formData: initialSchema.fields.reduce((acc, field) => {
    acc[field.id] = field.value;
    return acc;
  }, {}),
  activeFieldId: null,
};


export default function formReducer(state = initialState, action) {
    console.log('action---', action)
  switch (action.type) {
    case UPDATE_FIELD_VALUE:
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.payload.id]: action.payload.value
        }
      };
    case SET_ACTIVE_FIELD:
      return {
        ...state,
        activeFieldId: action.payload
      };
    case CLEAR_ACTIVE_FIELD:
      return {
        ...state,
        activeFieldId: null
      };
    default:
      return state;
  }
}