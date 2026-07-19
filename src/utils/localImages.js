import carousel1 from '../assets/images/carousel1.jpg';
import carousel2 from '../assets/images/carousel2.jpg';
import carousel3 from '../assets/images/carousel3.jpg';
import setup from '../assets/images/setup.jpg';
import setup1 from '../assets/images/setup1.jpg';
import setup2 from '../assets/images/setup2.jpg';
import image475221820 from '../assets/images/475221820_122136548576429869_8312463822336195423_n.jpg';
import image475239841 from '../assets/images/475239841_122136548642429869_2560054235312306399_n.jpg';
import image475523833 from '../assets/images/475523833_122136942218429869_3963890303000867119_n.jpg';
import image475548522 from '../assets/images/475548522_122136697406429869_5429055346947826461_n.jpg';
import image475675448 from '../assets/images/475675448_122136548624429869_6834062506110956025_n.jpg';
import image475727129 from '../assets/images/475727129_122136791840429869_5174838438570969675_n.jpg';
import image475742164 from '../assets/images/475742164_122136791750429869_5395125720154666929_n.jpg';
import image475780191 from '../assets/images/475780191_122136791624429869_1202363464945581392_n.jpg';
import image475798413 from '../assets/images/475798413_122136697550429869_3156450557738385110_n.jpg';
import image475850134 from '../assets/images/475850134_122136941966429869_7142244046582709201_n.jpg';
import image475854345 from '../assets/images/475854345_122137106816429869_8485967157835947802_n.jpg';
import image475867123 from '../assets/images/475867123_122136791726429869_5687358647229138448_n.jpg';
import image475922205 from '../assets/images/475922205_122136942128429869_3462557383761461515_n.jpg';
import image475967187 from '../assets/images/475967187_122137106846429869_3338363432623005079_n.jpg';
import image475976070 from '../assets/images/475976070_122137530584429869_6752280145449359870_n.jpg';
import image476075576 from '../assets/images/476075576_122136942350429869_8185271826379104433_n.jpg';
import image476160954 from '../assets/images/476160954_122137530494429869_8498354387676124451_n.jpg';
import image476350444 from '../assets/images/476350444_122137530392429869_4170243898240903320_n.jpg';
import image476354499 from '../assets/images/476354499_122137530620429869_4662189894895496215_n.jpg';
import image480237873 from '../assets/images/480237873_122138845250429869_1398059565065357762_n.jpg';
import image480278954 from '../assets/images/480278954_122138845124429869_8923468808848687221_n.jpg';
import image480460955 from '../assets/images/480460955_122138845214429869_5658862145973671398_n.jpg';

export const heroCarouselImages = [carousel1, carousel2, carousel3];

export const localEventImages = [
  carousel1,
  carousel2,
  carousel3,
  setup,
  setup1,
  setup2,
  image475221820,
  image475239841,
  image475523833,
  image475548522,
  image475675448,
  image475727129,
  image475742164,
  image475780191,
  image475798413,
  image475850134,
  image475854345,
  image475867123,
  image475922205,
  image475967187,
  image475976070,
  image476075576,
  image476160954,
  image476350444,
  image476354499,
  image480237873,
  image480278954,
  image480460955,
];

export const localGalleryImages = localEventImages.map((src) => ({
  src,
  category: 'Event',
}));
