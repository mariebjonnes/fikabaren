import {
  ArrowLeft,
  AtSign,
  Camera,
  HelpCircle,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react'

const Icons = {
  ArrowLeft,
  AtSign,
  Camera,
  HelpCircle,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Trash2,
  Users,
  X,
}

// Generisk ikonkomponent så att vi kan skriva <Icon name="Coffee" />
export default function Icon({ name, size = 20, ...props }) {
  const Component = Icons[name] || HelpCircle
  return <Component size={size} {...props} />
}
