import ServicePage, {
  createServiceMetadata,
  type ServicePageData,
} from "../ServicePage";

const service: ServicePageData = {
  slug: "computer-vision",

  name: "Computer Vision Development",

  seoTitle: "Computer Vision Development: Image Classification",

  seoDescription: "Computer vision development: custom image classification models trained on your images and deployed into your software via ONNX. Discuss your use case.",

  headline: "Computer vision development for image classification.",

  introduction: "If someone in your team spends hours looking at photos and sorting them into categories, such as pass or fail, which product or which condition, a computer vision model can often do the first pass for them. Indovate Technologies builds custom image classification models trained on your own images, and puts them into your software so they are used in daily work rather than left in a notebook.",

  offerings: [
    {
      title: "Custom image classification models",
      description: "Models trained with PyTorch, starting from a proven pre-trained network and fine-tuned on your images. This transfer-learning approach needs far fewer images than training from scratch.",
    },
    {
      title: "ONNX model export",
      description: "The trained model is exported to ONNX, an open format that runs on many platforms and is not tied to one vendor's cloud.",
    },
    {
      title: "Inference API",
      description: "A FastAPI service that receives an image and returns a category with a confidence score, so your web application, back office or automated workflow can call it like any other API.",
    },
    {
      title: "Review dashboard",
      description: "Where it helps, a screen where staff see predictions, check low-confidence results and correct them. Corrections become labelled data for the next round of training.",
    },
    {
      title: "Deployment",
      description: "The service is packaged with Docker and deployed to your cloud on AWS, Azure or Google Cloud, or to your own servers.",
    },
    {
      title: "Evaluation and retraining",
      description: "Accuracy is reported for each category on images the model has not seen, and the model can be retrained when your products, cameras or categories change.",
    },
  ],

  useCases: [
    {
      title: "Product and catalogue sorting",
      description: "Sort product or catalogue photos into the right category without someone checking each one by hand.",
    },
    {
      title: "Photo-based inspection",
      description: "Flag items as acceptable or needing review from a photo taken during inspection.",
    },
    {
      title: "Condition identification",
      description: "Identify the condition shown in a plant, crop or material image from a fixed list of known conditions.",
    },
    {
      title: "Routing and checking uploaded photos",
      description: "Route photos uploaded by customers or field staff to the right team, or check that a photo shows what it should before a process continues.",
    },
  ],

  additionalSections: [
    {
      id: "fit",
      label: "Fit",
      heading: "When image classification is the right tool.",
      introduction: "An image classifier looks at a picture and assigns it to one of a fixed set of categories, with a confidence score. It answers the question \"which category is this image?\".",
      items: [
        {
          title: "A good fit",
          description: "Tasks with a fixed list of categories that a trained person can tell apart by looking at the image.",
        },
        {
          title: "A different technique",
          description: "Finding where something is in a picture, counting objects or reading text are not classification tasks and need different approaches.",
        },
      ],
    },
    {
      id: "requirements",
      label: "Your Input",
      heading: "What you need to provide.",
      introduction: "You do not need a large dataset to find out whether the idea works. A short proof of concept on a sample of your images shows whether the categories can be told apart reliably, before you commit to a full build.",
      items: [
        {
          title: "Representative example images",
          description: "Images that look like the ones the model will see in real use, from the same cameras, lighting and angles where possible.",
        },
        {
          title: "A clear list of categories",
          description: "And someone on your team who can say which category an image belongs to when it is not obvious.",
        },
        {
          title: "A rule for uncertain results",
          description: "A decision on what happens when the model is unsure, for example sending the image to a person for review.",
        },
      ],
    },
    {
      id: "custom-model",
      label: "Approach",
      heading: "Why a custom model rather than an off-the-shelf vision API.",
      introduction: "General-purpose vision APIs recognise everyday objects well, but they do not know your products, your defects or your categories. Cloud custom-model tools can work for simple cases, but their features and availability change, and you are tied to one provider's pricing and platform. A custom model trained on your images and exported to ONNX can run where you choose and be retrained as your needs change. For some simple tasks a cloud tool is enough, and we will say so.",
    },
    {
      id: "handover",
      label: "Handover",
      heading: "What you receive at handover.",
      items: [
        {
          title: "The model and training code",
          description: "The trained model in ONNX format, together with the code used to train it.",
        },
        {
          title: "The inference service",
          description: "The FastAPI service, packaged with Docker, plus any dashboard or review screen built for the project.",
        },
        {
          title: "An evaluation report",
          description: "Accuracy for each category on held-out test images, including where the model gets confused.",
        },
        {
          title: "Documentation",
          description: "Instructions for running, monitoring and retraining the model.",
        },
      ],
    },
  ],

  technologies: [
    "Python",
    "PyTorch",
    "ONNX",
    "FastAPI",
    "React",
    "PostgreSQL",
    "Docker",
    "GitHub Actions",
    "AWS",
    "Microsoft Azure",
    "Google Cloud",
  ],

  relatedServices: [
    {
      name: "AI Development Services",
      href: "/services/ai-development",
    },
    {
      name: "Enterprise AI Integration Services",
      href: "/services/ai-integration",
    },
    {
      name: "Backend Development Services",
      href: "/services/backend-development",
    },
    {
      name: "Web Application Development",
      href: "/services/web-saas-development",
    },
    {
      name: "AI Workflow Automation Services",
      href: "/services/workflow-automation",
    },
    {
      name: "Cloud & DevOps Services",
      href: "/services/cloud-devops",
    },
    {
      name: "View all services",
      href: "/services",
    },
  ],

  ctaTitle: "Have a visual task your team does by hand?",

  ctaDescription: "Send us a description and a few sample images, and we will tell you whether image classification is a good fit and how we would approach it.",
};

export const metadata = createServiceMetadata(service);

export default function ComputerVisionPage() {
  return <ServicePage service={service} />;
}
