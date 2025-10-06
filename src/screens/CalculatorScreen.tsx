import React from 'react'
import { Text, View } from 'react-native'
import { colors, styles } from '../config/theme'
import { CalculatorButton } from '../components'
import { useCalculator } from '../hooks'

export const CalculatorScreen = () => {
  const {formula, number, prevNumber, buildNumber, 
    clean, toggleSign, deleteOperation,
    divideOperation, multiplyOperation, addOperation, 
    subtractOperation, calculateResult
  } = useCalculator();
  return (
    <View style={styles.calculatorConteinter}>
        <View style={{paddingHorizontal: 30, paddingBottom: 20}}>
          <Text 
            adjustsFontSizeToFit
            numberOfLines={1}
            style = {styles.mainResults}
          >  {formula} </Text>
           {
            ( formula === prevNumber )
              ? <Text style={ styles.subResults }/> 
              : (<Text
                  adjustsFontSizeToFit
                  numberOfLines={ 1 }
                  style={ styles.subResults }>
                  {  prevNumber }
                </Text>)
           }
        </View>
        <View style= {styles.row}>
          <CalculatorButton onPress={clean} label='C' color={colors.ligthGray} blackText/>
          <CalculatorButton onPress={toggleSign} label='+/-' color={colors.ligthGray} blackText/>
          <CalculatorButton onPress={deleteOperation} label='del' color={colors.ligthGray} blackText/>
          <CalculatorButton onPress={divideOperation} label='/' color={colors.orange}/>
        </View>
        <View style= {styles.row}>
          <CalculatorButton onPress = {()=>{buildNumber('7')}} label='7'/>
          <CalculatorButton onPress = {()=>{buildNumber('8')}} label='8'/>
          <CalculatorButton onPress = {()=>{buildNumber('9')}} label='9'/>
          <CalculatorButton onPress = {multiplyOperation} label='X' color={colors.orange}/>
        </View>
        <View style= {styles.row}>
          <CalculatorButton onPress = {()=>{buildNumber('4')}} label='4'/>
          <CalculatorButton onPress = {()=>{buildNumber('5')}} label='5'/>
          <CalculatorButton onPress = {()=>{buildNumber('6')}} label='6'/>
          <CalculatorButton onPress = {subtractOperation} label='-' color={colors.orange}/>
        </View>
        <View style= {styles.row}>
          <CalculatorButton onPress = {()=>{buildNumber('1')}} label='1'/>
          <CalculatorButton onPress = {()=>{buildNumber('2')}} label='2'/>
          <CalculatorButton onPress = {()=>{buildNumber('3')}} label='3'/>
          <CalculatorButton onPress = {addOperation} label='+' color={colors.orange}/>
        </View>
        <View style= {styles.row}>
          <CalculatorButton onPress = {()=>{buildNumber('0')}} label='0' doubleSize/>
          <CalculatorButton onPress = {()=>{buildNumber('.')}} label='.'/>
          <CalculatorButton onPress = {calculateResult} label='=' color={colors.orange}/>
        </View>
    </View>
  )
}
