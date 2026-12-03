import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, ViewStyle } from 'react-native';

// Atributo reconhecido pelo React Native Web; não é enviado à view nativa.
export const superficieVidro = Platform.OS==='web'?{dataSet:{'mani-superficie':'vidro'}}:{};

export function relevo(escuro:boolean,forte=false):ViewStyle {
  const cor=escuro?'rgba(0,0,0,.30)':'rgba(52,40,63,.12)';
  return Platform.OS==='web'
    ? {boxShadow:`0 ${forte?10:5}px ${forte?24:16}px ${cor}, 0 1px 2px ${cor}`}
    : {shadowColor:'#180F21',shadowOffset:{width:0,height:forte?7:3},shadowOpacity:escuro?.32:.12,shadowRadius:forte?15:9,elevation:forte?7:3};
}
export function usePressao(){
  const progresso=useRef(new Animated.Value(0)).current;
  const [reduzir,setReduzir]=useState(true);
  useEffect(()=>{void AccessibilityInfo.isReduceMotionEnabled().then(setReduzir);const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduzir);return()=>sub.remove();},[]);
  const mover=(valor:number)=>{progresso.stopAnimation();Animated.timing(progresso,{toValue:reduzir?0:valor,duration:valor?90:180,easing:Easing.out(Easing.cubic),useNativeDriver:true}).start();};
  return {pressionar:()=>mover(1),soltar:()=>mover(0),estilo:{transform:[{scale:progresso.interpolate({inputRange:[0,1],outputRange:[1,.965]})},{translateY:progresso.interpolate({inputRange:[0,1],outputRange:[0,2]})}]}};
}
