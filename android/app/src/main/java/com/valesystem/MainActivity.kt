package com.valesystem

import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  /**
   * Retorna o nome do componente principal registrado no JavaScript.
   * Deve ser exatamente o mesmo nome usado em AppRegistry.registerComponent no seu index.js.
   */
  override fun getMainComponentName(): String = "ValeSystem"

  /**
   * Retorna a instância do ReactActivityDelegate.
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  override fun onCreate(savedInstanceState: Bundle?) {
    // É recomendado passar 'null' para o super.onCreate para evitar problemas
    // com bibliotecas como o React Navigation durante a restauração de estado.
    super.onCreate(null)
  }
}