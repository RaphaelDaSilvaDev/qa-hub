*** Settings ***
Library    SeleniumLibrary

*** Variables ***
${URL}    https://www.google.com

*** Test Cases ***
Abrir Site No Navegador
    [Documentation]    Configuração específica para rodar dentro do Docker
    Abrir Navegador Docker    ${URL}
    [Teardown]    Close Browser

*** Keywords ***
Abrir Navegador Docker
    [Arguments]    ${target_url}
    ${options}=    Evaluate    sys.modules['selenium.webdriver'].ChromeOptions()    sys

    # FLAGS OBRIGATÓRIAS PARA DOCKER
    Call Method    ${options}    add_argument    --headless
    Call Method    ${options}    add_argument    --no-sandbox
    Call Method    ${options}    add_argument    --disable-dev-shm-usage
    Call Method    ${options}    add_argument    --disable-gpu

    # Cria o driver usando as opções acima
    Create Webdriver    Chrome    options=${options}
    Go To    ${target_url}